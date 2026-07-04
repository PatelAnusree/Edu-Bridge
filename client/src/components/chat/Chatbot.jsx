import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FiMaximize2, FiMinimize2, FiMessageCircle, FiSend, FiX } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import '../../styles/chatbot.css';

const DEFAULT_MESSAGES = [
	{
		id: 1,
		role: 'assistant',
		text: 'Hi, I am EduBridge AI Learning Assistant. Ask me about quizzes, mentors, study plans, or anything inside EduBridge.',
	},
];

const QUICK_PROMPTS = [
	'Summarize my dashboard',
	'Suggest my next quiz',
	'Plan a 30 minute study session',
];

const Chatbot = ({ embedded = false }) => {
	const { apiClient } = useAuth();
	const [isOpen, setIsOpen] = useState(embedded);
	const [isExpanded, setIsExpanded] = useState(false);
	const [message, setMessage] = useState('');
	const [messages, setMessages] = useState(DEFAULT_MESSAGES);
	const [loading, setLoading] = useState(false);
	const messagesEndRef = useRef(null);

	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages, isOpen]);

	const canSubmit = useMemo(() => message.trim().length > 0 && !loading, [message, loading]);

	const sendMessage = async (overrideText) => {
		const content = (overrideText ?? message).trim();
		if (!content) return;

		setLoading(true);
		setMessages(prev => [...prev, { id: Date.now(), role: 'user', text: content }]);
		setMessage('');

		try {
			const response = await apiClient.post('/chat', { message: content });
			setMessages(prev => [
				...prev,
				{
					id: Date.now() + 1,
					role: 'assistant',
					text: response.data?.response || 'I could not generate a response right now.',
				},
			]);
		} catch (error) {
			setMessages(prev => [
				...prev,
				{
					id: Date.now() + 1,
					role: 'assistant',
					text: error.response?.data?.message || 'Chat is unavailable right now. Please try again.',
				},
			]);
		} finally {
			setLoading(false);
		}
	};

	const panel = (
		<div className={`chatbot-panel ${embedded ? 'embedded' : 'floating'} ${isOpen ? 'open' : ''} ${isExpanded ? 'expanded' : ''}`}>
			<div className="chatbot-header">
				<div>
					<div className="chatbot-kicker">EduBridge AI</div>
					<h3>EduBridge Learning Assistant</h3>
				</div>
				{!embedded && (
					<div className="chatbot-header-actions">
						<button type="button" className="chatbot-icon-btn" onClick={() => setIsExpanded(prev => !prev)} aria-label={isExpanded ? 'Minimize chat' : 'Expand chat'}>
							{isExpanded ? <FiMinimize2 /> : <FiMaximize2 />}
						</button>
					<button type="button" className="chatbot-icon-btn" onClick={() => setIsOpen(false)} aria-label="Close chat">
						<FiX />
					</button>
					</div>
				)}
			</div>

			<div className="chatbot-body">
				{messages.map((entry) => (
					<div key={entry.id} className={`chatbot-row ${entry.role}`}>
						<div className={`chatbot-bubble ${entry.role}`}>
							{entry.text}
						</div>
					</div>
				))}
				{loading && (
					<div className="chatbot-row assistant">
						<div className="chatbot-bubble assistant typing">Thinking...</div>
					</div>
				)}
				<div ref={messagesEndRef} />
			</div>

			<div className="chatbot-prompts">
				{QUICK_PROMPTS.map((prompt) => (
					<button
						key={prompt}
						type="button"
						className="chatbot-chip"
						onClick={() => sendMessage(prompt)}
						disabled={loading}
					>
						{prompt}
					</button>
				))}
			</div>

			<form
				className="chatbot-input-row"
				onSubmit={(event) => {
					event.preventDefault();
					sendMessage();
				}}
			>
				<input
					value={message}
					onChange={(event) => setMessage(event.target.value)}
					placeholder="Ask your AI buddy..."
					disabled={loading}
				/>
				<button type="submit" className="chatbot-send-btn" disabled={!canSubmit} aria-label="Send message">
					<FiSend />
				</button>
			</form>
		</div>
	);

	if (embedded) {
		return panel;
	}

	return (
		<>
			{isOpen && panel}
			{!isOpen && (
				<button
					type="button"
					className="chatbot-fab"
					onClick={() => setIsOpen(true)}
					aria-label="Open AI chat buddy"
				>
					<span className="chatbot-fab-glow" />
					<span className="chatbot-fab-icon"><FiMessageCircle /></span>
					<span className="chatbot-fab-text">EduBridge AI</span>
				</button>
			)}
		</>
	);
};

export default Chatbot;
