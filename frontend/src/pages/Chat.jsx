import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    useParams,
} from "react-router-dom";

import {
    ArrowLeftIcon,
    PaperAirplaneIcon,
    UserCircleIcon,
    EllipsisVerticalIcon,
    FaceSmileIcon,
} from "@heroicons/react/24/outline";

import {
    getConversation,
    sendMessage,
    toggleMessageReaction,
} from "../api/conversations";

import useAuth from "../hooks/useAuth";

import {
    ChatPage,
    ChatHeader,
    ChatBack,
    ChatAvatarWrapper,
    ChatUserAvatar,
    ChatStatusDotAvatar,
    ChatUserInfo,
    ChatItemLink,
    ChatConnectionStatus,
    ChatStatusIconDot,
    ChatMoreButton,
    ChatError,
    ChatItemBanner,
    ChatItemImage,
    ChatItemDetails,
    ChatMessages,
    ChatEmpty,
    ChatEmptyIcon,
    ChatMessage,
    ChatBubbleWrapper,
    ChatBubbleRow,
    ChatBubble,
    ChatReactionTrigger,
    ChatReactionPicker,
    ChatReactionBtn,
    ChatReactionPills,
    ChatReactionPill,
    Count,
    ChatComposer,
    ChatState,
    ChatSpinner,
    ChatBackButton,
} from "./Chat.styled";



const REACTION_EMOJIS = ["👍", "❤️", "😂", "😮", "😢", "🔥"];

const Chat = () => {

    const { id } = useParams();

    const { user: currentUser } = useAuth();

    const [conversation, setConversation] =
        useState(null);

    const [messages, setMessages] =
        useState([]);

    const [message, setMessage] =
        useState("");

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [connectionStatus, setConnectionStatus] =
        useState("connecting");

    const [partnerOnline, setPartnerOnline] =
        useState(false);

    const [activeReactionPickerId, setActiveReactionPickerId] =
        useState(null);

    const socketRef =
        useRef(null);

    const messagesEndRef =
        useRef(null);


    // =====================================
    // GET JWT
    // =====================================

    const getAccessToken = () => {

        return (
            localStorage.getItem("access") ||
            localStorage.getItem("access_token") ||
            localStorage.getItem("accessToken")
        );

    };


    // =====================================
    // LOAD CONVERSATION
    // =====================================

    useEffect(() => {

        let cancelled = false;

        const loadConversation = async () => {

            try {

                setLoading(true);
                setError("");

                const response =
                    await getConversation(id);

                if (cancelled) {
                    return;
                }

                const data =
                    response.data;

                setConversation(data);

                setMessages(
                    data.messages ||
                    data.results ||
                    []
                );

            } catch (err) {

                console.error(
                    "CONVERSATION ERROR:",
                    err.response?.data || err
                );

                if (!cancelled) {

                    setError(
                        err.response?.data?.detail ||
                        "Unable to load conversation."
                    );

                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }

            }

        };

        loadConversation();

        return () => {
            cancelled = true;
        };

    }, [id]);


    // =====================================
    // WEBSOCKET
    // =====================================

    useEffect(() => {

        if (!id) {
            return;
        }

        const token =
            getAccessToken();

        if (!token) {

            console.error(
                "No access token found."
            );

            setConnectionStatus(
                "error"
            );

            setError(
                "You are not authenticated."
            );

            return;
        }


        // -----------------------------
        // Development URL
        // -----------------------------

        const protocol =
            window.location.protocol === "https:"
                ? "wss:"
                : "ws:";

        const host =
            import.meta.env.VITE_WS_HOST ||
            (window.location.port === "5173" || window.location.port === "3000"
                ? "127.0.0.1:8000"
                : window.location.host);

        const wsUrl =
            `${protocol}//${host}` +
            `/ws/conversations/${id}/` +
            `?token=${encodeURIComponent(token)}`;


        console.log(
            "Connecting WebSocket:",
            wsUrl.replace(
                token,
                "***"
            )
        );


        const socket =
            new WebSocket(wsUrl);

        socketRef.current =
            socket;


        // -----------------------------
        // OPEN
        // -----------------------------

        socket.onopen = () => {

            console.log(
                "WebSocket connected."
            );

            setConnectionStatus(
                "connected"
            );

            setError("");

        };


        // -----------------------------
        // MESSAGE
        // -----------------------------

        socket.onmessage = (event) => {

            try {

                const data =
                    JSON.parse(
                        event.data
                    );

                console.log(
                    "WebSocket message:",
                    data
                );


                if (
                    data.type ===
                    "connection_established"
                ) {

                    setConnectionStatus(
                        "connected"
                    );

                    return;
                }

                if (
                    data.type ===
                    "user_status"
                ) {
                    if (
                        data.username &&
                        data.username !==
                        currentUser?.username
                    ) {
                        setPartnerOnline(
                            data.status ===
                            "online"
                        );
                    }
                    return;
                }

                if (
                    data.type ===
                    "message_reaction"
                ) {
                    const {
                        message_id,
                        reactions,
                    } = data;

                    setMessages(
                        (previous) =>
                            previous.map(
                                (msg) => {
                                    if (
                                        String(
                                            msg.id
                                        ) ===
                                        String(
                                            message_id
                                        )
                                    ) {
                                        return {
                                            ...msg,
                                            reactions,
                                        };
                                    }
                                    return msg;
                                }
                            )
                    );

                    return;
                }


                if (
                    data.type ===
                    "message" ||
                    data.content ||
                    data.message
                ) {

                    const incoming =
                        data.message || data;

                    if (
                        !incoming ||
                        (!incoming.content &&
                         !incoming.message)
                    ) {
                        return;
                    }


                    setMessages(
                        (previous) => {

                            // Avoid duplicates
                            const exists =
                                previous.some(
                                    (msg) =>
                                        String(
                                            msg.id
                                        ) ===
                                        String(
                                            incoming.id
                                        )
                                );

                            if (exists) {
                                return previous;
                            }

                            return [
                                ...previous,
                                incoming,
                            ];

                        }
                    );

                }

            } catch (err) {

                console.error(
                    "WebSocket parse error:",
                    err
                );

            }

        };


        // -----------------------------
        // ERROR
        // -----------------------------

        socket.onerror = (event) => {

            console.error(
                "WebSocket error:",
                event
            );

            setConnectionStatus(
                "error"
            );

        };


        // -----------------------------
        // CLOSE
        // -----------------------------

        socket.onclose = (event) => {

            console.log(
                "WebSocket closed:",
                event.code,
                event.reason
            );

            setConnectionStatus(
                "disconnected"
            );

        };


        // -----------------------------
        // CLEANUP
        // -----------------------------

        return () => {

            console.log(
                "Closing WebSocket..."
            );

            socket.close();

            socketRef.current =
                null;

        };

    }, [id]);


    // =====================================
    // SCROLL
    // =====================================

    useEffect(() => {

        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });

    }, [messages]);


    // =====================================
    // SEND
    // =====================================

    const handleSend = async (event) => {

        event.preventDefault();

        const text =
            message.trim();

        if (!text) {
            return;
        }


        const socket =
            socketRef.current;


        if (
            socket &&
            socket.readyState ===
                WebSocket.OPEN
        ) {

            socket.send(
                JSON.stringify({
                    type: "send_message",
                    content: text,
                })
            );

            setMessage("");
            setError("");
            return;
        }


        // Fallback to REST API when WS is not connected
        try {
            const response =
                await sendMessage(id, text);

            const newMsg =
                response.data;

            setMessages(
                (previous) => {
                    const exists =
                        previous.some(
                            (msg) =>
                                String(msg.id) ===
                                String(newMsg.id)
                        );

                    if (exists) {
                        return previous;
                    }

                    return [
                        ...previous,
                        newMsg,
                    ];
                }
            );

            setMessage("");
            setError("");

        } catch (err) {

            console.error(
                "Failed to send message via REST:",
                err
            );

            setError(
                err.response?.data?.detail ||
                "Failed to send message."
            );

        }

    };


    // =====================================
    // TOGGLE REACTION
    // =====================================

    const handleToggleReaction = async (
        messageId,
        emoji
    ) => {

        setActiveReactionPickerId(null);

        const socket =
            socketRef.current;

        if (
            socket &&
            socket.readyState ===
                WebSocket.OPEN
        ) {

            socket.send(
                JSON.stringify({
                    type: "react_message",
                    message_id: messageId,
                    emoji,
                })
            );

            return;
        }

        try {

            const response =
                await toggleMessageReaction(
                    id,
                    messageId,
                    emoji
                );

            const updatedMsg =
                response.data;

            setMessages((previous) =>
                previous.map((msg) =>
                    String(msg.id) ===
                    String(messageId)
                        ? updatedMsg
                        : msg
                )
            );

        } catch (err) {

            console.error(
                "Failed to toggle reaction via REST:",
                err
            );

        }

    };


    // =====================================
    // LOADING
    // =====================================

    if (loading) {

        return (
            <ChatState>

                <ChatSpinner />

                <p>
                    Loading conversation...
                </p>

            </ChatState>
        );

    }


    // =====================================
    // ERROR
    // =====================================

    if (!conversation) {

        return (
            <ChatState>

                <h2>
                    Conversation unavailable
                </h2>

                <p>
                    {error ||
                        "This conversation could not be found."}
                </p>

                <ChatBackButton
                    to="/conversations"
                >
                    <ArrowLeftIcon />
                    Back to conversations
                </ChatBackButton>

            </ChatState>
        );

    }


    // =====================================
    // PARTICIPANT
    // =====================================

    const participants =
        conversation.participants ||
        [];

    const otherParticipant =
        participants.find((p) => {
            const pName =
                typeof p === "string"
                    ? p
                    : p?.username || p?.name;

            const pId =
                typeof p === "object"
                    ? p?.id
                    : null;

            if (currentUser) {
                if (
                    pId &&
                    Number(pId) ===
                    Number(currentUser.id)
                ) {
                    return false;
                }

                if (
                    pName &&
                    pName === currentUser.username
                ) {
                    return false;
                }
            }

            return true;
        });

    const participant =
        conversation.other_user ||
        conversation.seller ||
        conversation.buyer ||
        otherParticipant ||
        participants[0] ||
        null;


    const participantName =
        typeof participant === "string"
            ? participant
            : participant?.username ||
              participant?.name ||
              "Marketplace User";


    // =====================================
    // ITEM
    // =====================================

    const item =
        conversation.item ||
        null;


    // =====================================
    // RENDER
    // =====================================

    return (

        <ChatPage>


            {/* HEADER */}

            <ChatHeader>

                <ChatBack
                    to="/conversations"
                >
                    <ArrowLeftIcon />
                </ChatBack>


                <ChatAvatarWrapper>
                    <ChatUserAvatar>
                        <UserCircleIcon />
                    </ChatUserAvatar>
                    <ChatStatusDotAvatar
                        $status={
                            partnerOnline ||
                            connectionStatus ===
                            "connected"
                                ? "connected"
                                : connectionStatus ===
                                  "connecting"
                                ? "connecting"
                                : "disconnected"
                        }
                    />
                </ChatAvatarWrapper>


                <ChatUserInfo>

                    <h1>
                        {participantName}
                    </h1>

                    {item && (
                        <ChatItemLink
                            to={`/items/${item.id}`}
                        >
                            {item.name ||
                                item.title ||
                                "Marketplace item"}
                        </ChatItemLink>
                    )}

                </ChatUserInfo>


                <ChatConnectionStatus
                    $status={
                        partnerOnline ||
                        connectionStatus ===
                        "connected"
                            ? "connected"
                            : connectionStatus ===
                              "connecting"
                            ? "connecting"
                            : "disconnected"
                    }
                >
                    <ChatStatusIconDot />
                    {partnerOnline ||
                    connectionStatus ===
                    "connected"
                        ? "Online"
                        : connectionStatus ===
                          "connecting"
                        ? "Connecting..."
                        : "Offline"}
                </ChatConnectionStatus>


                <ChatMoreButton
                    type="button"
                >
                    <EllipsisVerticalIcon />
                </ChatMoreButton>

            </ChatHeader>


            {/* ERROR */}

            {error && (

                <ChatError>
                    {error}
                </ChatError>

            )}


            {/* ITEM */}

            {item && (

                <ChatItemBanner
                    to={`/items/${item.id}`}
                >

                    <ChatItemImage>

                        {(
                            item.image ||
                            item.image_url ||
                            item.thumbnail
                        ) ? (

                            <img
                                src={
                                    item.image ||
                                    item.image_url ||
                                    item.thumbnail
                                }
                                alt={
                                    item.name ||
                                    item.title ||
                                    "Item"
                                }
                            />

                        ) : (

                            <div>
                                No image
                            </div>

                        )}

                    </ChatItemImage>


                    <ChatItemDetails>

                        <span>
                            Item
                        </span>

                        <strong>
                            {item.name ||
                                item.title ||
                                "Marketplace item"}
                        </strong>

                        {item.price !==
                            undefined &&
                            item.price !== null && (

                            <b>
                                ₹
                                {Number(
                                    item.price
                                ).toLocaleString(
                                    "en-IN"
                                )}
                            </b>

                        )}

                    </ChatItemDetails>

                </ChatItemBanner>

            )}


            {/* MESSAGES */}

            <ChatMessages>

                {messages.length === 0 ? (

                    <ChatEmpty>

                        <ChatEmptyIcon>
                            <PaperAirplaneIcon />
                        </ChatEmptyIcon>

                        <h2>
                            Start the conversation
                        </h2>

                        <p>
                            Send a message to{" "}
                            {participantName}
                            {" "}about this item.
                        </p>

                    </ChatEmpty>

                ) : (

                    messages.map(
                        (msg) => {

                            const senderUsername =
                                typeof msg.sender === "string"
                                    ? msg.sender
                                    : msg.sender?.username ||
                                      msg.sender_username;

                            const senderId =
                                msg.sender_id ||
                                (typeof msg.sender === "object"
                                    ? msg.sender?.id
                                    : null);

                            const mine =
                                msg.is_mine ||
                                msg.sender_is_me ||
                                (currentUser &&
                                 senderId &&
                                 Number(senderId) ===
                                 Number(currentUser.id)) ||
                                (currentUser &&
                                 senderUsername &&
                                 senderUsername ===
                                 currentUser.username);


                            const content =
                                msg.content ||
                                msg.message ||
                                "";


                            const time =
                                msg.created_at
                                    ? new Date(
                                        msg.created_at
                                    ).toLocaleTimeString(
                                        "en-IN",
                                        {
                                            hour:
                                                "numeric",
                                            minute:
                                                "2-digit",
                                        }
                                    )
                                    : "";


                            const reactions =
                                msg.reactions ||
                                [];

                            const groupedReactions =
                                reactions.reduce(
                                    (
                                        acc,
                                        r
                                    ) => {
                                        acc[
                                            r.emoji
                                        ] =
                                            acc[
                                                r.emoji
                                            ] ||
                                            [];
                                        acc[
                                            r.emoji
                                        ].push(
                                            r
                                        );
                                        return acc;
                                    },
                                    {}
                                );


                            return (

                                <ChatMessage
                                    key={
                                        msg.id
                                    }
                                    $mine={
                                        mine
                                    }
                                >

                                    <ChatBubbleWrapper>

                                        <ChatBubbleRow>

                                            <ChatBubble>

                                                <p>
                                                    {content}
                                                </p>

                                                {time && (

                                                    <span>
                                                        {time}
                                                    </span>

                                                )}

                                            </ChatBubble>


                                            <ChatReactionTrigger
                                                type="button"
                                                $active={
                                                    activeReactionPickerId ===
                                                    msg.id
                                                }
                                                onClick={() =>
                                                    setActiveReactionPickerId(
                                                        activeReactionPickerId ===
                                                            msg.id
                                                            ? null
                                                            : msg.id
                                                    )
                                                }
                                                title="React to message"
                                            >
                                                <FaceSmileIcon />
                                            </ChatReactionTrigger>


                                            {activeReactionPickerId ===
                                                msg.id && (

                                                <ChatReactionPicker>

                                                    {REACTION_EMOJIS.map(
                                                        (
                                                            emoji
                                                        ) => (

                                                            <ChatReactionBtn
                                                                key={
                                                                    emoji
                                                                }
                                                                type="button"
                                                                onClick={() =>
                                                                    handleToggleReaction(
                                                                        msg.id,
                                                                        emoji
                                                                    )
                                                                }
                                                            >
                                                                {emoji}
                                                            </ChatReactionBtn>

                                                        )
                                                    )}

                                                </ChatReactionPicker>

                                            )}

                                        </ChatBubbleRow>


                                        {Object.keys(
                                            groupedReactions
                                        ).length >
                                            0 && (

                                            <ChatReactionPills>

                                                {Object.entries(
                                                    groupedReactions
                                                ).map(
                                                    ([
                                                        emoji,
                                                        list,
                                                    ]) => {

                                                        const hasReacted =
                                                            list.some(
                                                                (
                                                                    r
                                                                ) =>
                                                                    (r.user_id &&
                                                                        currentUser?.id &&
                                                                        Number(
                                                                            r.user_id
                                                                        ) ===
                                                                            Number(
                                                                                currentUser.id
                                                                            )) ||
                                                                    (r.username &&
                                                                        r.username ===
                                                                            currentUser?.username)
                                                            );


                                                        return (

                                                            <ChatReactionPill
                                                                key={
                                                                    emoji
                                                                }
                                                                type="button"
                                                                $active={
                                                                    hasReacted
                                                                }
                                                                onClick={() =>
                                                                    handleToggleReaction(
                                                                        msg.id,
                                                                        emoji
                                                                    )
                                                                }
                                                                title={list
                                                                    .map(
                                                                        (
                                                                            r
                                                                        ) =>
                                                                            r.username
                                                                    )
                                                                    .filter(
                                                                        Boolean
                                                                    )
                                                                    .join(
                                                                        ", "
                                                                    )}
                                                            >

                                                                <span>
                                                                    {emoji}
                                                                </span>

                                                                <Count>
                                                                    {
                                                                        list.length
                                                                    }
                                                                </Count>

                                                            </ChatReactionPill>

                                                        );

                                                    }
                                                )}

                                            </ChatReactionPills>

                                        )}

                                    </ChatBubbleWrapper>

                                </ChatMessage>

                            );

                        }
                    )

                )}


                <div
                    ref={
                        messagesEndRef
                    }
                />

            </ChatMessages>


            {/* COMPOSER */}

            <ChatComposer
                onSubmit={
                    handleSend
                }
            >

                <input
                    type="text"
                    value={message}
                    onChange={(event) =>
                        setMessage(
                            event.target.value
                        )
                    }
                    placeholder="Write a message..."
                />


                <button
                    type="submit"
                    disabled={
                        !message.trim()
                    }
                >
                    <PaperAirplaneIcon />
                </button>

            </ChatComposer>

        </ChatPage>

    );

};

export default Chat;