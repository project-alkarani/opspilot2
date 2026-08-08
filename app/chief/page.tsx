"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Bot, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Message = {
  id?: string;
  role: "assistant" | "user";
  content: string;
};

export default function ChiefPage() {
  const supabase = createClient();

  const [organizationName, setOrganizationName] = useState("");
  const [organizationId, setOrganizationId] = useState("");
  const [conversationId, setConversationId] = useState("");

  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadConversation() {
      setLoading(true);
      setErrorMessage("");

      // 1. Find the signed-in user
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setErrorMessage("You need to sign in first.");
        setLoading(false);
        return;
      }

      // 2. Find this user's organization
      const { data: organizations, error: organizationError } =
        await supabase
          .from("organizations")
          .select("id, name")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(1);

      if (organizationError) {
        setErrorMessage(organizationError.message);
        setLoading(false);
        return;
      }

      const organization = organizations?.[0];

      if (!organization) {
        setErrorMessage(
          "No organization found. Please complete onboarding first.",
        );
        setLoading(false);
        return;
      }

      setOrganizationId(organization.id);
      setOrganizationName(organization.name);

      // 3. Look for an existing Chief of Staff conversation
      const { data: conversations, error: conversationError } =
        await supabase
          .from("conversations")
          .select("id")
          .eq("organization_id", organization.id)
          .eq("user_id", user.id)
          .order("created_at", { ascending: true })
          .limit(1);

      if (conversationError) {
        setErrorMessage(conversationError.message);
        setLoading(false);
        return;
      }

      let activeConversationId = conversations?.[0]?.id;

      // 4. If none exists, create one
      if (!activeConversationId) {
        const { data: newConversation, error: createConversationError } =
          await supabase
            .from("conversations")
            .insert({
              organization_id: organization.id,
              user_id: user.id,
              title: "AI Chief of Staff",
            })
            .select("id")
            .single();

        if (createConversationError || !newConversation) {
          setErrorMessage(
            createConversationError?.message ??
              "Could not create conversation.",
          );
          setLoading(false);
          return;
        }

        activeConversationId = newConversation.id;

        // Create the first assistant message
        const welcomeMessage = `Welcome to ${organization.name}. I’m your OpsPilot AI Chief of Staff. As we connect your SOPs, projects, decisions, volunteers, and operational history, I’ll use that knowledge to help you manage the organization.`;

        const { error: welcomeError } = await supabase
          .from("messages")
          .insert({
            conversation_id: activeConversationId,
            role: "assistant",
            content: welcomeMessage,
          });

        if (welcomeError) {
          setErrorMessage(welcomeError.message);
          setLoading(false);
          return;
        }
      }

      setConversationId(activeConversationId);

      // 5. Load this organization's saved chat history
      const { data: savedMessages, error: messagesError } =
        await supabase
          .from("messages")
          .select("id, role, content, created_at")
          .eq("conversation_id", activeConversationId)
          .order("created_at", { ascending: true });

      if (messagesError) {
        setErrorMessage(messagesError.message);
        setLoading(false);
        return;
      }

      setMessages(
        (savedMessages ?? []).map((item) => ({
          id: item.id,
          role: item.role as "assistant" | "user",
          content: item.content,
        })),
      );

      setLoading(false);
    }

    loadConversation();
  }, []);

  async function sendMessage() {
    const text = message.trim();

    if (!text || !conversationId || sending) {
      return;
    }

    setSending(true);
    setErrorMessage("");
    setMessage("");

    // Show user's message immediately
    const temporaryUserMessage: Message = {
      role: "user",
      content: text,
    };

    setMessages((current) => [...current, temporaryUserMessage]);

    // 1. Save user's message
    const { data: savedUserMessage, error: userMessageError } =
      await supabase
        .from("messages")
        .insert({
          conversation_id: conversationId,
          role: "user",
          content: text,
        })
        .select("id, role, content")
        .single();

    if (userMessageError) {
      setErrorMessage(userMessageError.message);
      setSending(false);
      return;
    }

    // For now this is still a prototype answer.
    // Later OpenAI will generate this using organization memory.
    const assistantText =
      `I remember this conversation belongs to ${organizationName}. ` +
      `Your question was: "${text}". ` +
      `Once we connect the AI engine, I’ll answer using ${organizationName}'s saved SOPs, documents, decisions, projects, and previous conversations.`;

    // 2. Save assistant response
    const { data: savedAssistantMessage, error: assistantMessageError } =
      await supabase
        .from("messages")
        .insert({
          conversation_id: conversationId,
          role: "assistant",
          content: assistantText,
        })
        .select("id, role, content")
        .single();

    if (assistantMessageError) {
      setErrorMessage(assistantMessageError.message);
      setSending(false);
      return;
    }

    // Replace temporary state with the saved records
    setMessages((current) => {
      const withoutTemporary = current.slice(0, -1);

      return [
        ...withoutTemporary,
        {
          id: savedUserMessage.id,
          role: "user",
          content: savedUserMessage.content,
        },
        {
          id: savedAssistantMessage.id,
          role: "assistant",
          content: savedAssistantMessage.content,
        },
      ];
    });

    setSending(false);
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="flex items-center gap-3 text-zinc-400">
          <Loader2 className="size-5 animate-spin" />
          Loading organizational memory...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/dashboard"
          className="text-sm text-zinc-400 hover:text-white"
        >
          ← Back to dashboard
        </Link>

        <div className="mt-8 flex items-center gap-3">
          <div className="rounded-2xl bg-blue-600/15 p-3 text-blue-400">
            <Bot className="size-7" />
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-zinc-500">
              {organizationName || "OpsPilot"}
            </p>

            <h1 className="mt-1 text-4xl font-bold">
              AI Chief of Staff
            </h1>
          </div>
        </div>

        <p className="mt-5 max-w-2xl leading-7 text-zinc-400">
          Your conversations are now saved to this organization&apos;s
          workspace instead of this browser.
        </p>

        {errorMessage && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <section className="mt-10 flex min-h-[650px] flex-col rounded-3xl border border-white/10 bg-zinc-950">
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {messages.map((item, index) => (
              <div
                key={item.id ?? index}
                className={`flex ${
                  item.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-5 py-4 text-sm leading-7 ${
                    item.role === "user"
                      ? "bg-blue-600 text-white"
                      : "border border-white/10 bg-black text-zinc-300"
                  }`}
                >
                  {item.content}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black px-5 py-4 text-sm text-zinc-400">
                  <Loader2 className="size-4 animate-spin" />
                  Thinking...
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-white/10 p-5">
            <div className="flex items-end gap-3 rounded-2xl border border-white/10 bg-black p-3">
              <textarea
                value={message}
                onChange={(event) =>
                  setMessage(event.target.value)
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey
                  ) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                rows={2}
                placeholder={`Ask about ${organizationName || "your organization"}...`}
                className="min-h-14 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-zinc-600"
              />

              <button
                type="button"
                onClick={sendMessage}
                disabled={!message.trim() || sending}
                aria-label="Send message"
                className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowUp className="size-5" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}