"use client";

import React, { useEffect, useRef } from "react";

interface VideoRoomProps {
  roomId: string;
}

const VideoRoom: React.FC<VideoRoomProps> = ({ roomId }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const zpRef = useRef<any>(null);

  useEffect(() => {
    if (!roomId) return;

    const startMeeting = async () => {
      try {
        const { ZegoUIKitPrebuilt } =
          await import("@zegocloud/zego-uikit-prebuilt");

        const appId = Number(process.env.NEXT_PUBLIC_ZEGO_APP_ID);
        const serverSecret = process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET;

        if (!appId || !serverSecret) {
          console.error("Zego credentials missing in environment variables");
          return;
        }

        const userId = crypto.randomUUID();
        const userName = `User_${userId.slice(0, 5)}`;

        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
          appId,
          serverSecret,
          roomId,
          userId,
          userName,
        );

        const zp = ZegoUIKitPrebuilt.create(kitToken);
        zpRef.current = zp;

        if (containerRef.current) {
          zp.joinRoom({
            container: containerRef.current,
            scenario: {
              mode: ZegoUIKitPrebuilt.OneONoneCall,
            },
            showPreJoinView: false,
            showTextChat: true,
            showUserList: false,
            maxUsers: 2,
            turnOnMicrophoneWhenJoining: true,
            turnOnCameraWhenJoining: true,
          });
        }
      } catch (error) {
        console.error("Error starting video call:", error);
      }
    };

    startMeeting();

    return () => {
      if (zpRef.current) {
        try {
          // Pehle room leave karo
          zpRef.current.leaveRoom();

          // Phir instance destroy karo
          zpRef.current.destroy();
        } catch (error) {
          console.error("Cleanup error:", error);
        } finally {
          // Har condition me ref null karo
          zpRef.current = null;
        }
      }
    };
  }, [roomId]);

  return <div ref={containerRef} className="w-full h-[80vh]" />;
};

export default VideoRoom;
