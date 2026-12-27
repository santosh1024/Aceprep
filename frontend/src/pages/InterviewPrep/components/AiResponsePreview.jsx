import { LuCopy, LuCheck, LuCode } from "react-icons/lu";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useState } from "react";

const AIResponsePreview = ({ content }) => {
  if (!content) return null;

  return (
    <div className="max-w-4xl mx-auto text-slate-700">
      <div className="text-[14px] font-sans prose prose-sm max-w-none prose-headings:text-slate-900 prose-p:text-slate-700 prose-strong:text-slate-900 prose-a:text-violet-700 prose-blockquote:border-violet-300 prose-blockquote:text-slate-700 prose-li:marker:text-violet-600">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ node, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || "");
              const language = match ? match[1] : "";
              const isInline = !className;

              return !isInline ? (
                <CodeBlock code={String(children).replace(/\n$/, "")} language={language} />
              ) : (
                <code className="px-1 py-0.5 bg-slate-100 rounded text-sm text-violet-700" {...props}>
                  {children}
                </code>
              );
            },
            p({ children }) {
              return <p className="mb-4 leading-6">{children}</p>;
            },
            ul({ children }) {
              return <ul className="list-disc pl-6 space-y-2 my-4">{children}</ul>;
            },
            ol({ children }) {
              return <ol className="list-decimal pl-6 space-y-2 my-4">{children}</ol>;
            },
            li({ children }) {
              return <li className="mb-1">{children}</li>;
            },
            blockquote({ children }) {
              return <blockquote className="border-l-4 border-violet-300 pl-4 italic my-4 bg-violet-50/70 rounded-r-xl py-2">{children}</blockquote>;
            },
            h1({ children }) {
              return <h1 className="text-2xl font-bold mt-6 mb-4 text-slate-900">{children}</h1>;
            },
            h2({ children }) {
              return <h2 className="text-xl font-bold mt-6 mb-3 text-slate-900">{children}</h2>;
            },
            h3({ children }) {
              return <h3 className="text-lg font-bold mt-5 mb-2 text-slate-900">{children}</h3>;
            },
            h4({ children }) {
              return <h4 className="text-base font-bold mt-4 mb-2 text-slate-900">{children}</h4>;
            },
            a({ children, href }) {
              return (
                <a href={href} className="text-violet-700 hover:underline">
                  {children}
                </a>
              );
            },
            table({ children }) {
              return (
                <div className="overflow-x-auto my-4">
                  <table className="min-w-full divide-y divide-slate-200">{children}</table>
                </div>
              );
            },
            thead({ children }) {
              return <thead className="bg-slate-100">{children}</thead>;
            },
            tbody({ children }) {
              return <tbody className="divide-y divide-slate-200">{children}</tbody>;
            },
            tr({ children }) {
              return <tr>{children}</tr>;
            },
            th({ children }) {
              return <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">{children}</th>;
            },
            td({ children }) {
              return <td className="px-3 py-2 whitespace-nowrap text-sm text-slate-700">{children}</td>;
            },
            hr() {
              return <hr className="my-6 border-slate-200" />;
            },
            img({ src, alt }) {
              return <img src={src} alt={alt} className="my-4 max-w-full rounded" />;
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
};

function CodeBlock({ code, language }) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 4000);
  };

  return (
    <div className="relative my-6 rounded-xl overflow-hidden bg-gray-50 border border-gray-200">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-100 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <LuCode size={16} className="text-gray-500" />
          <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
            {language || "Code"}
          </span>
        </div>
        <button
          onClick={copyCode}
          className="text-gray-500 hover:text-gray-700 focus:outline-none relative group cursor-pointer"
          aria-label="Copy code"
        >
          {copied ? (
            <LuCheck size={16} className="text-green-600" />
          ) : (
            <LuCopy size={16} />
          )}
          {copied && (
            <span className="absolute top-8 right-0 bg-gray-800 text-white text-xs px-2 py-1 rounded-md opacity-80 group-hover:opacity-100 transition">
              Copied!
            </span>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={oneLight}
        customStyle={{ fontSize: 13.5, margin: 0, padding: "1rem", background: "transparent" }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

export default AIResponsePreview;
