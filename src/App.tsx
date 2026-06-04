import { useState } from "react";
import { login } from "./api/auth";
import {
  getCreditCheckResult,
  getCreditCheckSummary,
  uploadStudentRecords,
} from "./api/credit";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<any>(null);

  async function handleLogin() {
    try {
      const data = await login(username, password);
      localStorage.setItem("token", data.access_token);
      setMessage("登入成功，token 已儲存");
    } catch (error) {
      setMessage("登入失敗，請確認帳號密碼或後端是否啟動");
    }
  }

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      const data = await uploadStudentRecords(file);
      setMessage("上傳成功：" + JSON.stringify(data));
    } catch (error) {
      setMessage("上傳失敗，請確認是否已登入，且檔案格式為 JSON");
    }
  }

  async function handleGetSummary() {
    try {
      const data = await getCreditCheckSummary();
      setResult(data);
      setMessage("取得學分摘要成功");
    } catch (error) {
      setMessage("取得學分摘要失敗，請確認是否已登入");
    }
  }

  async function handleGetResult() {
    try {
      const data = await getCreditCheckResult();
      setResult(data);
      setMessage("取得完整學分檢核結果成功");
    } catch (error) {
      setMessage("取得完整結果失敗，請確認是否已登入");
    }
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>畢業學分檢核系統</h1>
      <h2>前端 API 串接測試</h2>

      <div>
        <input
          type="text"
          placeholder="帳號 username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="密碼 password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>登入</button>
      </div>

      <hr />

      <div>
        <p>上傳修課資料 JSON</p>
        <input type="file" accept=".json" onChange={handleUpload} />
      </div>

      <hr />

      <button onClick={handleGetSummary}>取得學分摘要</button>
      <button onClick={handleGetResult}>取得完整檢核結果</button>

      <p>{message}</p>

      <pre>{JSON.stringify(result, null, 2)}</pre>
    </div>
  );
}

export default App;