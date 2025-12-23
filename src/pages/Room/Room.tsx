import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import useUserStore from "@/hooks/store/useUserStore";
import { socket } from "@/lib/socket";
import type { GamePhase } from "@/types/game/GameState";
import type { Player } from "@/types/game/Player";
import { Fragment, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { toast } from "sonner";

const Room = () => {
  const { username } = useUserStore();
  const navigate = useNavigate();
  const { roomId } = useParams<{ roomId: string }>();

  const [players, setPlayers] = useState<Player[]>([]);
  const [phase, setPhase] = useState<GamePhase>("waiting");

  useEffect(() => {
    if (!roomId) return;

    const handleRoomUpdate = ({
      roomId,
      players,
      phase,
    }: {
      roomId: string;
      players: Player[];
      phase: GamePhase;
    }) => {
      console.log("Room update received:", roomId, players, phase);
      setPlayers(players);
      setPhase(phase);
    };

    const handlePlayerLeft = ({ username }: { username: string }) => {
      toast.info(`${username} left the room`);
    };

    const handleRoomClosed = ({ message }: { message: string }) => {
      toast.error(message);
      navigate("/");
    };

    socket.on("roomUpdate", handleRoomUpdate);
    socket.on("playerLeft", handlePlayerLeft);
    socket.on("roomClosed", handleRoomClosed);

    // Initial sync (important on refresh)
    socket.emit("getRoomData", { roomId });

    return () => {
      socket.off("roomUpdate", handleRoomUpdate);
      socket.off("playerLeft", handlePlayerLeft);
      socket.off("roomClosed", handleRoomClosed);
    };
  }, [roomId, navigate]);

  const copyRoomId = async () => {
    if (!roomId) return;
    await navigator.clipboard.writeText(roomId);
    toast.success(`${roomId} copied to clipboard`);
  };

  const handleStartGame = () => {
    // socket.emit("startGame", { roomId });
  };

  return (
    <div className="h-screen flex items-center justify-center gap-8">
      <Card className="w-md">
        <CardHeader>
          <CardTitle className="text-3xl text-center">
            {phase === "waiting" ? "Waiting Room..." : "Game in Progress"}
          </CardTitle>
        </CardHeader>

        <CardContent className="flex items-center justify-center gap-8">
          <code className="px-4 py-2 text-2xl border-2 rounded-lg">
            {roomId || "Loading..."}
          </code>

          <Button
            onClick={copyRoomId}
            className="scale-150 font-bold"
            disabled={!roomId}
          >
            Copy
          </Button>
        </CardContent>
        {players.map((player) =>
          player.username === username && player.host ? (
            <CardFooter>
              <Button onClick={handleStartGame}>Start Game</Button>
            </CardFooter>
          ) : (
            ""
          )
        )}
      </Card>

      <ScrollArea className="h-72 w-48 rounded-md border">
        <div className="p-4">
          <h4 className="mb-4 text-sm leading-none font-medium">
            Players List ({players.length})
          </h4>

          {players.length === 0 ? (
            <p className="text-sm text-gray-500">No players yet...</p>
          ) : (
            players.map((player) => (
              <Fragment key={player.socketId}>
                <div
                  className="text-sm"
                  style={{
                    color: player.username === username ? "skyblue" : "",
                  }}
                >
                  <span
                    style={{
                      color: player.host ? "gold" : "",
                    }}
                  >
                    {player.username}
                    {player.host && " 👑"}
                  </span>
                </div>
                <Separator className="my-2" />
              </Fragment>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
};

export default Room;
