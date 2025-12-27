import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '../../store/chatStore';
import { useAuthStore } from '../../store/authStore';
import { chat } from '../../config/gemini';
import { supabase } from '../../config/supabase';
import { BOT_PERSONAS } from '../../services/chatbots/BotPersonas';

const bots = [
    { id: 'anger', name: 'Anger Regulator', emoji: '😤', role: 'Helps manage frustration and anger.' },
    { id: 'anxiety', name: 'Anxiety Calmer', emoji: '😰', role: 'Techniques for calming anxiety.' },
    { id: 'relationships', name: 'Relationship Guide', emoji: '💝', role: 'Advice for healthy relationships.' },
    { id: 'confidence', name: 'Confidence Builder', emoji: '💪', role: 'Boost your self-esteem.' },
    { id: 'general', name: 'Innera Compass', emoji: '🧭', role: 'General psychological support.' },
];



export default function ChatInterface() {
    const { messages, addMessage, setMessages, currentBot, setCurrentBot } = useChatStore();
    const { user } = useAuthStore();
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const [userProfile, setUserProfile] = useState(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Fetch User Profile for Context
    useEffect(() => {
        const fetchProfile = async () => {
            if (!user) return;
            const { data } = await supabase
                .from('psychological_profiles')
                .select('analysis')
                .eq('user_id', user.id)
                .single();

            if (data?.analysis) {
                setUserProfile(data.analysis);
            }
        };
        fetchProfile();
    }, [user]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { role: 'user', content: input, timestamp: new Date() };
        addMessage(userMsg);
        setInput('');
        setIsTyping(true);

        try {
            // Lookup persona based on current bot ID
            let systemInstruction = BOT_PERSONAS[currentBot?.id] || BOT_PERSONAS.general;

            // INJECT PROFILE CONTEXT
            if (userProfile) {
                systemInstruction += `\n\n[CRITICAL CONTEXT: USER PSYCHOLOGICAL PROFILE]\nThe user you are chatting with has the following psychological profile. Use this to tailor your advice, tone, and insights. Do not explicitly mention "according to your profile" constantly, but use the data to be empathetic and accurate.\n\nDATA:\n${JSON.stringify(userProfile)}`;
            }

            // Pass full message history AND system instruction
            // Model selection is now handled automatically by gemini.js smart fallback
            const responseText = await chat([...messages, userMsg], undefined, systemInstruction);

            const botMsg = { role: 'model', content: responseText, timestamp: new Date() };
            addMessage(botMsg);

            // 2. Save to Supabase
            saveToDb(userMsg, botMsg);

        } catch (error) {
            console.error("Chat Error:", error);
            addMessage({ role: 'model', content: "I'm having trouble connecting right now. Please try again.", timestamp: new Date(), error: true });
        } finally {
            setIsTyping(false);
        }
    };

    const saveToDb = async (uMsg, bMsg) => {
        if (!user) return;
        try {
            // 1. Get or Create Session for this Bot
            let { data: sessionData, error: sessionError } = await supabase
                .from('chat_sessions')
                .select('id')
                .eq('user_id', user.id)
                .eq('bot_id', currentBot?.id || 'general')
                .single();

            if (!sessionData) {
                const { data: newSession, error: createError } = await supabase
                    .from('chat_sessions')
                    .insert({
                        user_id: user.id,
                        bot_id: currentBot?.id || 'general',
                        updated_at: new Date().toISOString()
                    })
                    .select()
                    .single();

                if (createError) throw createError;
                sessionData = newSession;
            } else {
                // Update timestamp
                await supabase
                    .from('chat_sessions')
                    .update({ updated_at: new Date().toISOString() })
                    .eq('id', sessionData.id);
            }

            // 2. Insert Messages
            await supabase.from('chat_messages').insert([
                { session_id: sessionData.id, role: 'user', content: uMsg.content },
                { session_id: sessionData.id, role: 'model', content: bMsg.content }
            ]);

        } catch (err) {
            console.error("Failed to save chat history:", err);
        }
    };

    return (
        <div className="h-[calc(100vh-2rem)] flex gap-4 p-4 overflow-hidden">
            {/* Sidebar - Bots */}
            <div className="w-1/4 bg-white/50 backdrop-blur-md rounded-2xl p-4 border border-white/40 hidden md:block overflow-y-auto">
                <h3 className="font-display font-bold text-brown-900 mb-4">Companions</h3>
                <div className="space-y-2">
                    {bots.map(bot => (
                        <button
                            key={bot.id}
                            onClick={() => { setCurrentBot(bot); setMessages([]); }} // Clear on switch for demo
                            className={`w-full text-left p-3 rounded-xl flex items-center gap-3 transition-all ${currentBot?.id === bot.id ? 'bg-brown-100 border border-brown-300' : 'hover:bg-white/60'
                                }`}
                        >
                            <span className="text-2xl">{bot.emoji}</span>
                            <div>
                                <div className="font-semibold text-brown-900 text-sm">{bot.name}</div>
                                <div className="text-xs text-brown-600 truncate">{bot.role}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 bg-white/80 backdrop-blur-md rounded-2xl flex flex-col border border-white/40 shadow-xl overflow-hidden relative">

                {/* Header */}
                <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white/50">
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">{currentBot?.emoji || '🧭'}</span>
                        <div>
                            <h2 className="font-bold text-brown-900">{currentBot?.name || 'Innera Compass'}</h2>
                            <span className="text-xs text-green-600 flex items-center gap-1">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Online
                            </span>
                        </div>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {messages.length === 0 && (
                        <div className="text-center text-gray-500 mt-20">
                            <p className="text-4xl mb-2">👋</p>
                            <p>Say hello to start your session.</p>
                        </div>
                    )}

                    {messages.map((msg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user'
                                ? 'bg-brown-600 text-white rounded-tr-none shadow-lg'
                                : 'bg-white border border-gray-100 text-brown-900 rounded-tl-none shadow-sm'
                                }`}>
                                {msg.content}
                            </div>
                        </motion.div>
                    ))}

                    {isTyping && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                            <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                            </div>
                        </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 bg-white/50 border-t border-gray-100">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type your message..."
                            className="flex-1 input-field bg-white"
                            disabled={isTyping}
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || isTyping}
                            className="btn-primary p-3 rounded-xl aspect-square flex items-center justify-center disabled:opacity-50"
                        >
                            ➤
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
