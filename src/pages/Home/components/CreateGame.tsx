import { Button } from "@/components/ui/button";
import useUserStore from "@/hooks/store/useUserStore";
import { socket } from "@/lib/socket";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const CreateGame = () => {
  const navigate = useNavigate();
  const { username } = useUserStore();

  useEffect(() => {
    socket.connect();
  }, []);

  const createRoomHanlder = () => {
    socket.emit("createRoom", { username });

    socket.on("roomCreated", ({ roomId }: { roomId: string }) => {
      navigate(`/room/${roomId}`);
    });
  };

  return <Button onClick={createRoomHanlder}>Create Game</Button>;
};
export default CreateGame;
