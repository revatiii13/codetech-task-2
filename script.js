const e = React.createElement;
const { useState, useEffect } = React;

function App() {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("chat")) || [];
        setMessages(saved);
    }, []);

    function sendMessage() {
        if (!text.trim()) return;

        const msg = {
            user: "User",
            message: text,
            time: new Date().toLocaleTimeString()
        };

        const updated = [...messages, msg];
        setMessages(updated);
        localStorage.setItem("chat", JSON.stringify(updated));
        setText("");
    }

    return e("div", { className: "chat-container" },
        e("h2", null, "Frontend Chat (No Backend)"),
        e("div", { className: "chat-box" },
            messages.map((m, i) =>
                e("div", { key: i, className: "chat-message" },
                    e("strong", null, m.user + ": "),
                    m.message,
                    e("div", { className: "time" }, m.time)
                )
            )
        ),
        e("div", { className: "input-box" },
            e("input", {
                value: text,
                onChange: ev => setText(ev.target.value),
                placeholder: "Type message..."
            }),
            e("button", { onClick: sendMessage }, "Send")
        )
    );
}

ReactDOM.createRoot(document.getElementById("root"))
    .render(e(App));
