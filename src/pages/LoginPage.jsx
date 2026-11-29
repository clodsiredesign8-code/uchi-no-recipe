import { useNavigate } from "react-router";

export function LoginPage() {
  const navigate = useNavigate(); 
  
  function Navigate() {
    navigate('/recipes');
  }

  return(
    <div>
      <h1>ログインページ</h1>
      <form>

      </form>
      <button onClick={Navigate}>ログイン</button>
    </div>
  );
}