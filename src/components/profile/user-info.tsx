"use client";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import { Button } from "../ui/button";

export const UserInfo = () => {
  const { data: session } = useSession();

  return (
    <div className='bg-component rounded-lg my-4'>
      <div className='px-2 flex items-center gap-x-2 py-4'>
        {session?.user?.image ? (
          <Image
            height={50}
            width={50}
            className='rounded-full'
            alt='User profile image'
            src={session?.user?.image}
          ></Image>
        ) : null}
        <div className='flex flex-col items-start justify-center'>
          <p className='text-component-font font-semibold'>
            {session?.user?.name}
          </p>
          <Button
            onClick={() => {
              signOut({ redirectTo: "/" });
            }}
            className='px-0 py-0 h-fit'
            variant='link'
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
};
