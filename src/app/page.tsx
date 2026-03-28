"use client";

import { useState } from "react";
import { generateText } from "ai";
import { deepseek } from "@ai-sdk/deepseek";

export default function VirtualEventAgendaPage() {
  const [formData, setFormData] = useState({
    eventType: "",
    eventTitle: "",
    targetAudience: "",
    duration: "",
    format: "",
    sessions: "",
    tone: "",
    additionalNotes: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");

    try {
      const { text } = await generateText({
        model: deepseek("deepseek-chat"),
        prompt: `You are an expert virtual event planner and producer. Create a comprehensive virtual event agenda based on the following specifications:

- Event Type: ${formData.eventType}
- Event Title: ${formData.eventTitle}
- Target Audience: ${formData.targetAudience}
- Event Duration: ${formData.duration}
- Format: ${formData.format}
- Number of Sessions / Key Topics: ${formData.sessions}
- Tone / Vibe: ${formData.tone}
- Additional Notes: ${formData.additionalNotes}

Provide a detailed agenda including:
1. Event Overview & Goals
2. Full Timed Agenda with Session Titles, Descriptions, and Speakers
3. Break / Networking Blocks
4. Interactive Elements (polls, Q&A, breakout rooms)
5. Technical Setup Requirements (platform, tools, bandwidth)
6. Moderator / Host Guide
7. Engagement Strategies
8. Post-Event Follow-up Recommendations
9. Estimated Audience Size & Scalability Notes

Format with clear markdown, time stamps, and bullet points.`,
      });
      setOutput(text);
    } catch {
      setOutput("Error generating event agenda. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-3">
            Virtual Event Agenda Generator
          </h1>
          <p className="text-slate-400 text-lg">
            Plan compelling virtual events with AI-powered agenda creation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-5 text-emerald-300">Event Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Event Type</label>
                <select name="eventType" value={formData.eventType} onChange={handleChange} required
                  className="w-full bg-slate-800/60 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-emerald-400 focus:outline-none">
                  <option value="">Select type...</option>
                  <option value="Conference / Summit">Conference / Summit</option>
                  <option value="Webinar / Workshop">Webinar / Workshop</option>
                  <option value="Product Launch">Product Launch</option>
                  <option value="Team Town Hall">Team Town Hall</option>
                  <option value="Networking Mixer">Networking Mixer</option>
                  <option value="Training / Bootcamp">Training / Bootcamp</option>
                  <option value="Panel Discussion">Panel Discussion</option>
                  <option value="Award Ceremony">Award Ceremony</option>
                  <option value="Hackathon">Hackathon / Sprint Event</option>
                  <option value="Community Meetup">Community Meetup</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-1">Event Title</label>
                <input type="text" name="eventTitle" value={formData.eventTitle} onChange={handleChange} required
                  placeholder="e.g., The Future of AI in Education Summit 2026"
                  className="w-full bg-slate-800/60 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-1">Target Audience</label>
                <input type="text" name="targetAudience" value={formData.targetAudience} onChange={handleChange} required
                  placeholder="e.g., EdTech founders, K-12 teachers, investors"
                  className="w-full bg-slate-800/60 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-1">Event Duration</label>
                <select name="duration" value={formData.duration} onChange={handleChange} required
                  className="w-full bg-slate-800/60 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-emerald-400 focus:outline-none">
                  <option value="">Select duration...</option>
                  <option value="30 minutes">30 minutes (Lightning)</option>
                  <option value="1 hour">1 hour (Quick)</option>
                  <option value="2 hours">2 hours (Standard)</option>
                  <option value="Half-day (3-4 hours)">Half-day (3-4 hours)</option>
                  <option value="Full-day (6-8 hours)">Full-day (6-8 hours)</option>
                  <option value="Multi-day (2-3 days)">Multi-day (2-3 days)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-1">Format</label>
                <select name="format" value={formData.format} onChange={handleChange} required
                  className="w-full bg-slate-800/60 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-emerald-400 focus:outline-none">
                  <option value="">Select format...</option>
                  <option value="Live-streamed with Q&A">Live-streamed with Q&A</option>
                  <option value="Pre-recorded + Live Discussion">Pre-recorded + Live Discussion</option>
                  <option value="Fully Interactive (Breakout Rooms)">Fully Interactive (Breakout Rooms)</option>
                  <option value="Hybrid (Live + Async)">Hybrid (Live + Async)</option>
                  <option value="Gaming / Metaverse-based">Gaming / Metaverse-based</option>
                  <option value="Fireside Chat Style">Fireside Chat Style</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-1">Sessions / Topics to Cover</label>
                <input type="text" name="sessions" value={formData.sessions} onChange={handleChange} required
                  placeholder="e.g., 5 sessions: Keynote, AI demo, panel, networking, wrap-up"
                  className="w-full bg-slate-800/60 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-1">Tone / Vibe</label>
                <select name="tone" value={formData.tone} onChange={handleChange} required
                  className="w-full bg-slate-800/60 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-emerald-400 focus:outline-none">
                  <option value="">Select tone...</option>
                  <option value="Formal / Corporate">Formal / Corporate</option>
                  <option value="Casual / Conversational">Casual / Conversational</option>
                  <option value="Energetic / Inspirational">Energetic / Inspirational</option>
                  <option value="Educational / Thought-provoking">Educational / Thought-provoking</option>
                  <option value="Playful / Fun">Playful / Fun</option>
                  <option value="Intense / Hackathon-style">Intense / Hackathon-style</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-1">Additional Notes</label>
                <textarea name="additionalNotes" value={formData.additionalNotes} onChange={handleChange} rows={3}
                  placeholder="Platform choice, special requirements, speaker info..."
                  className="w-full bg-slate-800/60 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none resize-none" />
              </div>

              <button type="submit" disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50">
                {loading ? "Generating..." : "Generate Agenda"}
              </button>
            </form>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-5 text-teal-300">Generated Agenda</h2>
            <div className="bg-slate-900/70 rounded-xl p-4 min-h-[500px] max-h-[600px] overflow-y-auto">
              {output ? (
                <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap">
                  {output.split("\n").map((line, i) => {
                    if (line.startsWith("# ")) return <h1 key={i} className="text-xl font-bold text-emerald-300 mt-4 mb-2">{line.slice(2)}</h1>;
                    if (line.startsWith("## ")) return <h2 key={i} className="text-lg font-semibold text-teal-300 mt-3 mb-2">{line.slice(3)}</h2>;
                    if (line.startsWith("### ")) return <h3 key={i} className="text-md font-semibold text-white mt-2 mb-1">{line.slice(4)}</h3>;
                    if (line.startsWith("- ")) return <li key={i} className="text-slate-300 ml-4">{line.slice(2)}</li>;
                    if (line.trim() === "") return <br key={i} />;
                    return <p key={i} className="text-slate-300">{line}</p>;
                  })}
                </div>
              ) : (
                <p className="text-slate-500 italic">Your virtual event agenda will appear here...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
