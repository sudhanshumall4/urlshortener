import { useState } from 'react';
import api from '../../../shared/api.js';

const Home = () => {

    // 1. State management
    const [originalUrl, setOriginalUrl] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [copied, setCopied] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // 2. Shorten URL
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);
        setShortUrl("");
        setCopied(false);

        try {
            const response = await api.post("/health/shorten", {
                originalUrl
            });

            const { shortUrl } = response.data.data;

            setShortUrl(shortUrl);

            console.log(response.data);
            console.log(shortUrl);

        } catch (error) {
            console.error("URL shortening error:", error);
            setError(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
    );

        } finally {
            setLoading(false);
        }
    };

    // 3. Copy shortened URL
    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(shortUrl);

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);

        } catch (error) {
            console.error("Failed to copy URL:", error);
        }
    };

    // 4. Render frontend
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">

            <main className="w-full max-w-lg rounded-2xl border border-slate-300 bg-white px-8 py-10 text-center">

                <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Shorten Your Long URLs
                </h1>

                <p className="mb-7 text-lg text-slate-500">
                    Create short and shareable links
                </p>

                {/* URL submission form */}

                <form onSubmit={handleSubmit}>

                    <input
                        type="url"
                        placeholder="Enter your long URL"
                        value={originalUrl}
                        onChange={(e) => setOriginalUrl(e.target.value)}
                        required
                        className="w-full rounded-lg border-2 border-slate-300 bg-slate-100 px-4 py-3.5 text-slate-900 placeholder-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-4 rounded-lg bg-teal-700 px-7 py-3.5 font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? "Shortening..." : "Shorten URL"}
                    </button>
          
                </form>
{error && (
    <div
        role="alert"
        className="mt-4 rounded-lg border border-red-300 bg-red-50 p-4 text-red-700"
    >
        {error}
    </div>
)}
                {/* 5. Display generated URL */}

                {shortUrl && (
                    <div className="mt-6 rounded-lg border border-teal-200 bg-teal-50 p-4">

                        <p className="font-semibold text-slate-700">
                            Your Shortened URL
                        </p>

                        <a
                            href={shortUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 block break-all text-teal-700 hover:underline"
                        >
                            {shortUrl}
                        </a>

                        <button
                            type="button"
                            onClick={handleCopy}
                            className="mt-4 rounded-lg bg-teal-700 px-5 py-2 font-semibold text-white hover:bg-teal-800"
                        >
                            {copied ? "Copied ✓" : "Copy URL"}
                        </button>

                    </div>
                )}

            </main>

        </div>
    );
};

export default Home;