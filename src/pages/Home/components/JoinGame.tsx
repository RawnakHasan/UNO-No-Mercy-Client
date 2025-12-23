import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import useUserStore from "@/hooks/store/useUserStore";
import { socket } from "@/lib/socket";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

const JoinGame = () => {
  const navigate = useNavigate();
  const { username } = useUserStore();
  const [roomId, setRoomId] = useState("");
  const [isJoining, setIsJoining] = useState(false);

  useEffect(() => {
    socket.connect();

    // Set up listeners
    const handleRoomJoined = ({ roomId }: { roomId: string }) => {
      toast.success("Successfully joined room!");
      navigate(`/room/${roomId}`);
      setIsJoining(false);
    };

    const handleError = ({ message }: { message: string }) => {
      toast.error(message);
      setIsJoining(false);
    };

    socket.on("roomJoined", handleRoomJoined);
    socket.on("error", handleError);

    return () => {
      socket.off("roomJoined", handleRoomJoined);
      socket.off("error", handleError);
    };
  }, [navigate]);

  const joinRoomHandler = () => {
    if (!roomId.trim()) {
      toast.error("Please enter a room code");
      return;
    }

    if (!username) {
      toast.error("Username not set");
      return;
    }

    setIsJoining(true);
    socket.emit("joinRoom", { roomId: roomId.toUpperCase(), username });
  };

  return (
    <Card className="w-96">
      <CardHeader>
        <CardTitle className="text-2xl text-center">Join Game</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <FieldGroup>
          <Field>
            <FieldLabel>Room Code</FieldLabel>
            <form id="roomId">
              <Input
                value={roomId}
                onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                placeholder="Enter 6-digit code"
                maxLength={6}
                className="text-center text-xl tracking-wider font-mono"
              />
            </form>
          </Field>
        </FieldGroup>
        <Button
          form="roomId"
          type="submit"
          onClick={joinRoomHandler}
          disabled={isJoining || !roomId.trim()}
          className="w-full"
        >
          {isJoining ? "Joining..." : "Join Game"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default JoinGame;
