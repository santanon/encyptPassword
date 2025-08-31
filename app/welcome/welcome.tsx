import React from "react";
import CryptoJS from "crypto-js";
import bcrypt from "bcryptjs";
import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  const [textarea, setTextarea] = React.useState("");
  const [results, setResults] = React.useState<{
    base64: string;
    cryptojs: string;
    bcrypt: string;
  }[]>([]);
  const secretKey = "My$ecretKey2025!"; // สามารถเปลี่ยนได้

  function toBase64Unicode(str: string) {
    return btoa(unescape(encodeURIComponent(str)));
  }

  function handleEncrypt(e: React.FormEvent) {
    e.preventDefault();
    // แยกแต่ละบรรทัดเป็น password
    const lines = textarea.split(/\r?\n/).filter(line => line.trim() !== "");
    const newResults: {
      base64: string;
      cryptojs: string;
      bcrypt: string;
    }[] = lines.map((pw) => ({ base64: "", cryptojs: "", bcrypt: "" }));
    let doneCount = 0;
    lines.forEach((pw, idx) => {
      const base64 = toBase64Unicode(pw);
      const cryptojs = CryptoJS.AES.encrypt(pw, secretKey).toString();
      bcrypt.hash(pw, 10, (err, hash) => {
        newResults[idx] = {
          base64,
          cryptojs,
          bcrypt: hash || "",
        };
        doneCount++;
        if (doneCount === lines.length) {
          setResults([...newResults]);
        }
      });
    });
  }

  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
        <header className="flex flex-col items-center gap-9">
          <div className="w-[500px] max-w-[100vw] p-4 flex flex-col items-center justify-center">
            <div className="flex items-center gap-3 mb-2">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-lg">
                <rect x="3" y="11" width="18" height="10" rx="2" fill="#e0e7ff"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span className="text-3xl font-extrabold text-blue-700 drop-shadow">Encrypt Playground</span>
            </div>
            <div className="text-gray-500 text-center text-base font-medium">ทดลองเข้ารหัสรหัสผ่านด้วย Base64, AES, และ bcryptjs</div>
          </div>
        </header>
        <div className="max-w-[600px] w-full space-y-6 px-4">
          {/* textarea สำหรับกรอก password หลายบรรทัด และปุ่มเข้ารหัส */}
          <form onSubmit={handleEncrypt} className="flex flex-col gap-4 border rounded-2xl p-4 mb-4">
            <label className="font-medium">กรอก Password ทีละบรรทัด (แต่ละบรรทัดจะถูกเข้ารหัสแยกกัน)</label>
            <textarea
              className="border rounded px-3 py-2 font-mono min-h-[120px]"
              value={textarea}
              onChange={e => setTextarea(e.target.value)}
              placeholder={"Password1\nPassword2\nPassword3"}
              required
            />
            <button type="submit" className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700 mt-2">ตกลง</button>
          </form>
          {results.length > 0 && (
            <div className="flex flex-col gap-4">
              {results.map((res, idx) => (
                <div key={idx} className="flex flex-col md:flex-row gap-4 border rounded-xl p-3 bg-white/80 dark:bg-gray-900/60">
                  <div className="w-32 font-bold text-center text-gray-600 dark:text-gray-300">Password #{idx + 1}</div>
                  <div className="flex-1 bg-gray-100 dark:bg-gray-800 p-2 rounded break-all">
                    <div className="font-medium text-xs text-gray-500">Base64</div>
                    <div className="text-blue-700 dark:text-blue-400 text-xs">{res.base64}</div>
                  </div>
                  <div className="flex-1 bg-gray-100 dark:bg-gray-800 p-2 rounded break-all">
                    <div className="font-medium text-xs text-gray-500">CryptoJS (AES)</div>
                    <div className="text-green-700 dark:text-green-400 text-xs">{res.cryptojs}</div>
                  </div>
                  <div className="flex-1 bg-gray-100 dark:bg-gray-800 p-2 rounded break-all">
                    <div className="font-medium text-xs text-gray-500">bcryptjs (hash)</div>
                    <div className="text-yellow-700 dark:text-yellow-400 text-xs">{res.bcrypt}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
