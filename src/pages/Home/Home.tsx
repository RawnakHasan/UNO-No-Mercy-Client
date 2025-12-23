import useUserStore from "@/hooks/store/useUserStore";
import { generateDeck } from "@/types/game/DeckBuilder";
import { CreateGame, JoinGame, UsernameForm } from "@/pages/Home/components";
import { Button } from "@/components/ui/button";

const Home = () => {
  const { username, resetUsername } = useUserStore();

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
        <CreateGame />
        <JoinGame />
        <Button variant="destructive" onClick={resetUsername}>
          Reset Username
        </Button>
      </div>
    );
  }
};
export default Home;
