import CreateGame from "@/components/CreateGame";
import JoinGame from "@/components/JoinGame";
import UsernameForm from "@/components/UsernameForm";
import useUserStore from "@/hooks/store/useUserStore";
import { generateDeck } from "@/types/game/DeckBuilder";

const Home = () => {
  const { username } = useUserStore();

  console.log(generateDeck());

  if (!username) {
    return (
      <div className="h-screen flex items-center justify-center">
        <UsernameForm />
      </div>
    );
  } else {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-8">
        <h1 className="text-2xl font-semibold">Welcome, {username}</h1>
        <div className="flex gap-8">
          <CreateGame />
          <JoinGame />
        </div>
      </div>
    );
  }
};
export default Home;
