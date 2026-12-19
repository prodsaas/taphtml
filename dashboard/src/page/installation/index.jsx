import "./styles.css";
import { useState } from "preact/hooks";
import { useToast } from "../../context/toastContext";
import useAdminStore from "../../store/adminStore";

export default function Installation() {
    const { toast } = useToast();

    const widget = useAdminStore((s) => s.widget);
    const [tab, setTab] = useState("html");

    const copy = (text, msg) => {
        navigator.clipboard.writeText(text);
        toast.success(msg);
    };

    const scriptCode = `<script async type="module" src="${import.meta.env.VITE_WIDGET_URL}" data-id="${widget?.id}"></script>`;
    const reactCode = `import ChatWidget from "@prodsaas/taphtml";\n\nexport default function App() {\n    return (\n        <ChatWidget widgetID="${widget?.id}" />\n    );\n}`;
    const nextCode = `"use client";\n\nimport ChatWidget from "@prodsaas/taphtml";\n\nexport default function Home() {\n    return (\n        <ChatWidget widgetID="${widget?.id}" />\n    );\n}`;

    return (
        <div className="layout">
            <h3>Installation</h3>

            <div className="install">
                <div className="install-tabs">
                    <button
                        type="button"
                        onClick={() => setTab("html")}
                        className={tab === "html" ? "active" : ""}
                    >
                        HTML
                    </button>
                    <button
                        type="button"
                        onClick={() => setTab("npm")}
                        className={tab === "npm" ? "active" : ""}
                    >
                        React / Next.js
                    </button>
                </div>

                {tab === "html" ? (
                    <>
                        <div>
                            <p>1. Copy the script shown below.</p>
                            <div className="code">
                                <pre className="code-box">
                                    <code><span className="symbol-1">&lt;</span><span className="color-1">script</span><br />    <span className="color-2">async</span><br />    <span className="color-2">type</span><span className="symbol-2">=</span><span className="symbol-3">"</span><span className="color-3">module</span><span className="symbol-3">"</span><br />    <span className="color-2">src</span><span className="symbol-2">=</span><span className="symbol-3">"<span className="color-3 link">{import.meta.env.VITE_WIDGET_URL}</span>"</span><br />    <span className="color-2">data-id</span><span className="symbol-2">=</span><span className="symbol-3">"<span className="color-3">{widget?.id}</span>"</span><br /><span className="symbol-1">&gt;</span><span className="symbol-1">&lt;/</span><span className="color-1">script</span><span className="symbol-1">&gt;</span></code>
                                </pre>
                                <button
                                    onClick={() => copy(scriptCode, "Script copied to clipboard")}
                                    className="copy-btn"
                                >
                                    Copy
                                </button>
                            </div>
                        </div>

                        <div>
                            <p>2. Paste the copied script inside the <span className="symbol-1">&lt;</span><span>head</span><span className="symbol-1">&gt;</span> or <span className="symbol-1">&lt;</span><span>body</span><span className="symbol-1">&gt;</span> of your website.</p>
                            <div className="codes">
                                <pre className="code-box">
                                    <code>
                                        <span className="symbol-1">&lt;</span><span className="symbol-1">!</span><span className="color-1">DOCTYPE</span> <span className="color-2">html</span><span className="symbol-1">&gt;</span><br />
                                        <span className="symbol-1">&lt;</span><span className="color-1">html</span> <span className="color-2">lang</span><span className="symbol-2">=</span><span className="symbol-3"><span className="color-3">"en"</span></span><span className="symbol-1">&gt;</span><br />
                                        <br />
                                        <span className="symbol-1">&lt;</span><span className="color-1">head</span><span className="symbol-1">&gt;</span><br />
                                        {`    `}<span className="comment">&lt;!-- TapHTML script inside {`<head>`} --&gt;</span><br />
                                        {`    `}<span className="symbol-1">&lt;</span><span className="color-1">script</span><br />        <span className="color-2">async</span><br />        <span className="color-2">type</span><span className="symbol-2">=</span><span className="symbol-3">"</span><span className="color-3">module</span><span className="symbol-3">"</span><br />        <span className="color-2">src</span><span className="symbol-2">=</span><span className="symbol-3">"<span className="color-3 link">{import.meta.env.VITE_WIDGET_URL}</span>"</span><br />        <span className="color-2">data-id</span><span className="symbol-2">=</span><span className="symbol-3">"<span className="color-3">{widget?.id}</span>"</span><br />    <span className="symbol-1">&gt;</span><span className="symbol-1">&lt;/</span><span className="color-1">script</span><span className="symbol-1">&gt;</span><br />
                                        <span className="symbol-1">&lt;/</span><span className="color-1">head</span><span className="symbol-1">&gt;</span><br />
                                        <br />
                                        <span className="symbol-1">&lt;/</span><span className="color-1">html</span><span className="symbol-1">&gt;</span><br />
                                    </code>
                                </pre>
                                <pre className="code-box">
                                    <code>
                                        <span className="symbol-1">&lt;</span><span className="symbol-1">!</span><span className="color-1">DOCTYPE</span> <span className="color-2">html</span><span className="symbol-1">&gt;</span><br />
                                        <span className="symbol-1">&lt;</span><span className="color-1">html</span> <span className="color-2">lang</span><span className="symbol-2">=</span><span className="symbol-3"><span className="color-3">"en"</span></span><span className="symbol-1">&gt;</span><br />
                                        <br />
                                        <span className="symbol-1">&lt;</span><span className="color-1">body</span><span className="symbol-1">&gt;</span><br />
                                        {`    `}<span className="comment">&lt;!-- TapHTML script inside {`<body>`} --&gt;</span><br />
                                        {`    `}<span className="symbol-1">&lt;</span><span className="color-1">script</span><br />        <span className="color-2">async</span><br />        <span className="color-2">type</span><span className="symbol-2">=</span><span className="symbol-3">"</span><span className="color-3">module</span><span className="symbol-3">"</span><br />        <span className="color-2">src</span><span className="symbol-2">=</span><span className="symbol-3">"<span className="color-3 link">{import.meta.env.VITE_WIDGET_URL}</span>"</span><br />        <span className="color-2">data-id</span><span className="symbol-2">=</span><span className="symbol-3">"<span className="color-3">{widget?.id}</span>"</span><br />    <span className="symbol-1">&gt;</span><span className="symbol-1">&lt;/</span><span className="color-1">script</span><span className="symbol-1">&gt;</span><br />
                                        <span className="symbol-1">&lt;/</span><span className="color-1">body</span><span className="symbol-1">&gt;</span><br />
                                        <br />
                                        <span className="symbol-1">&lt;/</span><span className="color-1">html</span><span className="symbol-1">&gt;</span><br />
                                    </code>
                                </pre>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        <div>
                            <p>1. Install the <a href="https://www.npmjs.com/package/@prodsaas/taphtml" target="_blank" rel="noopener noreferrer">@prodsaas/taphtml</a> package.</p>
                            <div className="code">
                                <pre className="code-box">
                                    <code><span className="color-1">npm</span> <span className="color-2">i</span> <span className="color-3">@prodsaas/taphtml</span></code>
                                </pre>
                                <button
                                    onClick={() => copy("npm i @prodsaas/taphtml", "Command copied to clipboard")}
                                    className="copy-btn"
                                >
                                    Copy
                                </button>
                            </div>
                        </div>

                        <div>
                            <p>2. Import and render <span className="symbol-1">&lt;</span><span>ChatWidget</span> <span className="symbol-1">/&gt;</span> in your React or Next.js app.</p>
                            <div className="codes">
                                <div className="code">
                                    <pre className="code-box">
                                        <code>
                                            <span className="comment">// React</span><br />
                                            <br />
                                            <span className="color-1">import</span> <span className="color-2">ChatWidget</span> <span className="color-1">from</span> <span className="color-3">"@prodsaas/taphtml"</span><span className="symbol-2">;</span><br />
                                            <br />
                                            <span className="color-1">export default function</span> <span className="color-2">App</span><span className="symbol-2">() {"{"}</span><br />
                                            {`    `}<span className="color-1">return</span> <span className="symbol-2">(</span><br />
                                            {`        `}<span className="symbol-1">&lt;</span><span className="color-1">ChatWidget</span> <span className="color-2">widgetID</span><span className="symbol-2">=</span><span className="symbol-3">"<span className="color-3">{widget?.id}</span>"</span> <span className="symbol-1">/&gt;</span><br />
                                            {`    `}<span className="symbol-2">);</span><br />
                                            <span className="symbol-2">{"}"}</span>
                                        </code>
                                    </pre>
                                    <button
                                        onClick={() => copy(reactCode, "Code copied to clipboard")}
                                        className="copy-btn"
                                    >
                                        Copy
                                    </button>
                                </div>
                                <div className="code">
                                    <pre className="code-box">
                                        <code>
                                            <span className="comment">// Next.js</span><br />
                                            <br />
                                            <span className="color-3">"use client"</span><span className="symbol-2">;</span><br />
                                            <br />
                                            <span className="color-1">import</span> <span className="color-2">ChatWidget</span> <span className="color-1">from</span> <span className="color-3">"@prodsaas/taphtml"</span><span className="symbol-2">;</span><br />
                                            <br />
                                            <span className="color-1">export default function</span> <span className="color-2">Home</span><span className="symbol-2">() {"{"}</span><br />
                                            {`    `}<span className="color-1">return</span> <span className="symbol-2">(</span><br />
                                            {`        `}<span className="symbol-1">&lt;</span><span className="color-1">ChatWidget</span> <span className="color-2">widgetID</span><span className="symbol-2">=</span><span className="symbol-3">"<span className="color-3">{widget?.id}</span>"</span> <span className="symbol-1">/&gt;</span><br />
                                            {`    `}<span className="symbol-2">);</span><br />
                                            <span className="symbol-2">{"}"}</span>
                                        </code>
                                    </pre>
                                    <button
                                        onClick={() => copy(nextCode, "Code copied to clipboard")}
                                        className="copy-btn"
                                    >
                                        Copy
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}