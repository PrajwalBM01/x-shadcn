import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { EllipsisIcon } from "lucide-react";
import { Button } from "./ui/button";

interface profile {
  name: string;
    id: string;
    pfp:string
}

const FollowProfile = ({ name, id, pfp }:profile) => {
  return (
    <div className="flex gap-2 justify-center items-center">
      <Avatar>
        <AvatarImage src={pfp} />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div className="flex justify-between w-full items-center-safe">
        <div>
          <div>
            <h1>{name}</h1>
          </div>
          <p className="text-neutral-500 text-xs">{id}</p>
        </div>
        <Button className="rounded-full">Follow</Button>
      </div>
    </div>
  );
};

export default FollowProfile;
