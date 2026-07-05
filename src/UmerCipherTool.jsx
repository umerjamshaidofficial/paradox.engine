import React, { useState, useEffect } from 'react';
import { encodeParadox, decodeParadox } from './umerCipherCore';

export default function UmerCipherTool() {
  // Initialize states with values from localStorage if they exist, otherwise fallback to defaults
  const [mode, setMode] = useState(() => {
    return localStorage.getItem('paradox_mode') || 'textToCipher';
  });
  const [input, setInput] = useState(() => {
    return localStorage.getItem('paradox_input') || '';
  });
  const [output, setOutput] = useState(() => {
    return localStorage.getItem('paradox_output') || '';
  });
  const [error, setError] = useState(() => {
    return localStorage.getItem('paradox_error') || '';
  });
  
  const [copied, setCopied] = useState(false);

  // Synchronize application states with localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('paradox_mode', mode);
    localStorage.setItem('paradox_input', input);
    localStorage.setItem('paradox_output', output);
    localStorage.setItem('paradox_error', error);
  }, [mode, input, output, error]);

  // Compute real-time metric counts for the visual experience
  const characterCount = input.length;
  const wordCount = input.trim() ? input.trim().split(/\s+/).length : 0;
  const bitCount = output ? output.replace(/[^01]/g, '').length : 0;

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClearAll = () => {
    setInput('');
    setOutput('');
    setError('');
    // Clear item history keys explicitly from storage tracking
    localStorage.removeItem('paradox_input');
    localStorage.removeItem('paradox_output');
    localStorage.removeItem('paradox_error');
  };

  const handleSwapMode = () => {
    const nextMode = mode === 'textToCipher' ? 'cipherToText' : 'textToCipher';
    setMode(nextMode);
    
    // Swap input values dynamically if valid translation properties exist to save user typing time
    if (!error && output && !output.includes('Awaiting')) {
      const formerOutput = output;
      setInput(formerOutput);
      setError('');
      try {
        let result = nextMode === 'textToCipher' ? encodeParadox(formerOutput) : decodeParadox(formerOutput);
        setOutput(result.output);
      } catch (err) {
        setError(err.message || 'Conversion error encountered.');
        setOutput('');
      }
    } else {
      handleClearAll();
    }
  };

  const handleProcess = (val) => {
    setInput(val);
    setError('');
    
    if (!val.trim()) {
      setOutput('');
      return;
    }

    try {
      let result;
      if (mode === 'textToCipher') {
        result = encodeParadox(val);
      } else {
        result = decodeParadox(val);
      }
      setOutput(result.output);
    } catch (err) {
      setError(err.message || 'Conversion error encountered.');
      setOutput('');
    }
  };

  return (
    <div className="w-full bg-[#f8fafc] text-slate-800 font-sans antialiased selection:bg-cyan-100">
      
      {/* Sleek Top Navigation Bar */}
      <nav className="w-full bg-white border-b border-slate-200/80 sticky top-0 z-50 px-6 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5 group cursor-pointer">
            {/* Minimalist Geometric Logo */}
            <div className="relative flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 shadow-md shadow-cyan-500/20">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-sm font-medium tracking-[0.2em] text-slate-900 uppercase font-sans">
              paradox<span className="font-light text-slate-400">.engine</span>
            </span>
          </div>
        </div>
      </nav>

      {/* Main Container Sandbox Wrapper - Compact Padding */}
      <main className="max-w-6xl mx-auto px-4 pt-4 pb-12">
        
        {/* Tightened Headers Section */}
        <div className="text-center mb-4">
          <h1 className="text-2xl font-light tracking-tight text-slate-900 sm:text-3xl">
            {mode === 'textToCipher' ? 'Text to Cipher Matrix' : 'Cipher Matrix to Text'}
          </h1>
          <p className="mt-0.5 text-xs text-slate-400 font-light max-w-md mx-auto">
            High-precision cryptographic mapping engine with adaptive case-overlay arrays.
          </p>
        </div>

        {/* Dynamic Toolbar Mode Bar Layout */}
        <div className="bg-white border border-slate-200 rounded-t-2xl px-5 py-2.5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-6 text-xs font-normal text-slate-500">
            <span className={`pb-0.5 transition-all ${mode === 'textToCipher' ? 'text-cyan-600 font-medium border-b-2 border-cyan-500' : ''}`}>
              {mode === 'textToCipher' ? 'English / Roman Urdu' : 'Encrypted Bitstream'}
            </span>
            
            {/* Seamless Layout Switcher Arrow Button */}
            <button 
              onClick={handleSwapMode}
              className="p-1.5 rounded-full hover:bg-slate-100 border border-slate-200/60 text-slate-400 hover:text-slate-700 transition duration-200 active:scale-95 cursor-pointer"
              title="Swap Languages Mode"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>

            <span className={`pb-0.5 transition-all ${mode === 'cipherToText' ? 'text-cyan-600 font-medium border-b-2 border-cyan-500' : ''}`}>
              {mode === 'textToCipher' ? 'Encrypted Bitstream' : 'English / Roman Urdu'}
            </span>
          </div>
          
          {output && (
            <button
              onClick={handleCopy}
              className="text-[11px] font-medium text-cyan-600 hover:text-cyan-700 bg-cyan-50 hover:bg-cyan-100/70 px-2.5 py-1 rounded-lg transition dynamic-copy cursor-pointer"
            >
              {copied ? '✓ Copied text' : 'Copy Output'}
            </button>
          )}
        </div>

        {/* Compact Side-by-Side Fixed-Height Translation Workstation */}
        <div className="grid grid-cols-1 md:grid-cols-2 bg-white border-x border-b border-slate-200 rounded-b-2xl shadow-sm divide-y md:divide-y-0 md:divide-x divide-slate-200 overflow-hidden h-[280px]">
          
          {/* Left Panel: Raw Dynamic Input Space */}
          <div className="p-5 flex flex-col justify-between bg-white h-full overflow-hidden">
            <div className="flex-grow overflow-y-auto pr-1">
              <textarea
                value={input}
                onChange={(e) => handleProcess(e.target.value)}
                placeholder={mode === 'textToCipher' ? 'Enter text to encrypt...' : 'Enter 8-bit binary stream blocks to decrypt...'}
                className="w-full h-full min-h-[140px] border-0 outline-none p-0 focus:ring-0 text-slate-800 placeholder-slate-300 font-light text-base resize-none bg-transparent leading-relaxed"
              />
            </div>

            {/* Real-time Input Metrics Progress Track */}
            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-normal tracking-wide select-none shrink-0">
              <div className="flex items-center gap-3">
                <span>{characterCount} {mode === 'textToCipher' ? 'characters' : 'bits'}</span>
                <span>&bull;</span>
                <span>{wordCount} words</span>
                {input && (
                  <>
                    <span>&bull;</span>
                    {/* Minimalist interactive Trash Bin Button component */}
                    <button 
                      onClick={handleClearAll}
                      className="text-slate-400 hover:text-rose-500 transition duration-150 p-0.5 rounded hover:bg-rose-50 cursor-pointer"
                      title="Clear All Content"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-1v-6m1-4h.538C13.924 3 13 4 13 4H11s-.924-1-1.538-1H9m6 4H9" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
              {input.trim() && (
                <span className="text-emerald-500 flex items-center gap-1 font-medium">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 animate-ping" />
                  Live
                </span>
              )}
            </div>
          </div>

          {/* Right Panel: Output Engine Matrix Preview */}
          <div className="p-5 bg-slate-50/60 flex flex-col justify-between h-full overflow-hidden">
            <div className="flex-grow overflow-y-auto pr-1 mb-2">
              {error ? (
                <div className="text-xs font-light text-rose-500 leading-relaxed bg-rose-50/50 border border-rose-100 p-3 rounded-xl">
                  <span className="font-semibold block mb-0.5">Bitstream Parsing Error</span>
                  {error}
                </div>
              ) : (
                <div className={`text-base leading-relaxed ${output ? 'text-slate-800 font-normal break-all' : 'text-slate-300 italic font-light select-none'}`}>
                  {output || 'Translation output details will render automatically here...'}
                </div>
              )}
            </div>

            {/* Real-time Output Security Telemetry Bar */}
            <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-400 font-normal tracking-wide select-none shrink-0">
              <div>
                {output ? (
                  <span>Matrix Weight: <strong className="font-semibold font-mono text-slate-600">{bitCount} bits</strong></span>
                ) : (
                  <span>Awaiting logic compilation</span>
                )}
              </div>
              
              {output && (
                <div className="flex items-center gap-1 text-cyan-600 font-medium">
                  <svg className="w-3 h-3 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>Validated</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Brand Core Documentation Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-200/60 pt-8">
          
          {/* Purpose Context Block */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.15em] text-slate-400 uppercase mb-3 select-none flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
              Purpose
            </h3>
            <p className="text-sm font-light text-slate-500 leading-relaxed">
              The main purpose of this tool is to let you convert normal text (like English or Roman Urdu) into a secret sequence of <span className="font-normal text-slate-700">0s and 1s (binary code)</span> that nobody can read easily. It helps you hide secrets, pass secret messages, or experiment with custom code tricks safely.
            </p>
          </div>

          {/* How It Works Context Block */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.15em] text-slate-400 uppercase mb-3 select-none flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              How It Works
            </h3>
            <ol className="text-sm font-light text-slate-500 space-y-2 list-none p-0 m-0">
              <li className="flex items-start gap-2">
                <span className="font-medium text-cyan-600 text-xs mt-0.5">01.</span>
                <span><strong>Saves Symbols:</strong> It converts punctuation marks like commas or question marks into hidden text tokens so they do not get lost.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium text-cyan-600 text-xs mt-0.5">02.</span>
                <span><strong>Remembers Capital Letters:</strong> It tracks exactly which letters are UPPERCASE or lowercase using a hidden map.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium text-cyan-600 text-xs mt-0.5">03.</span>
                <span><strong>Mixes in Fake Noise:</strong> It throws random filler symbols into the text mix before building the final binary sequence, ensuring the output code looks completely scrambled.</span>
              </li>
            </ol>
          </div>
          
        </div>
      </main>
    </div>
  );
}