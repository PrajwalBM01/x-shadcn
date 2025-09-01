import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import FollowProfile from "./FollowProfile";
import { Input } from "./ui/input";
import { Search } from "lucide-react";

const AppRightbar = () => {
  return (
    <div className="max-xl:hidden max-w-xs w-full p-2 flex flex-col gap-4">
          <div className="flex justify-center items-center border rounded-lg p-1 bg-primary-foreground shadow-xs">
              <Search size={20}/>
        <Input placeholder="Search"/>
      </div>
      <Card className="bg-primary-foreground">
        <CardHeader>
          <CardTitle>You might like</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <FollowProfile
            name="shadcn"
            id="@shadcn"
            pfp="https://pbs.twimg.com/profile_images/1593304942210478080/TUYae5z7_400x400.jpg"
          />
          <FollowProfile
            name="Manu Arora"
            id="@manupaji"
            pfp="https://pbs.twimg.com/profile_images/1417752099488636931/cs2R59eW_400x400.jpg"
          />
          <FollowProfile
            name="Prajwal B M"
            id="@xshadowdev"
            pfp="https://pbs.twimg.com/profile_images/1929797598703243267/gxCxC7GT_400x400.jpg"
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default AppRightbar;
