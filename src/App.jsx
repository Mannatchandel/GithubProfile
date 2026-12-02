import "./App.css";
import {useState} from"react";
const App = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [repo,setRepo] = useState([]);
  async function searchUser(e){
    e.preventDefault();
    try{
      setLoading(true);
    let url=`https://api.github.com/users/${encodeURIComponent(username)}`
    const res =await fetch(url)
    if(!res.ok) throw new Error("user not found");
    const data = await res.json();
    setUser(data);
    console.log(data);

    let url2=`https://api.github.com/users/${encodeURIComponent(username)}/repos`;
    const res2 = await fetch(url2);
    const data2= await res2.json();
    setRepo(data2);
    console.log(data2);
    }
    catch(err){
      setError(err.message);
    }
    finally{
      setLoading(false);
    }
  }
  return (<>
<div className="container">
  <h1>Git hub profile viewer</h1>
  <form onSubmit={searchUser}>
    <input type="serach" value={username} onChange={(e)=>setUsername(e.target.value)}/>
    <button>search</button>
  </form>
  <div className="profile">
    {user && (
      <div className="profile-data">
        <img src={user.avatar_url} alt=""/>
        <h2>{user.login}</h2>
        <h2>{user.name}</h2>
        <a href={user.html_url} target="_blank">view github id</a>
      </div>
    )
  }
  </div>
  <div className="repo">
    {repo.length>0 && (
      <div className="repo-data">
        <h2>Repositories</h2>
          {repo.map((val)=>(
             <span><a href={val.html_url} target="_blank">{val.name}</a></span>
          ))}
      </div>
    )}
  </div>
  {loading && <p>Loading...</p>}
  {error && <p>{error}</p>}
</div>
  </>)
}
export default App;