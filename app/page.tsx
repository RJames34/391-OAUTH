import { auth, signIn } from "@/auth"

export default async function Home() {
  const session = await auth()

  if (!session) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="p-8 border border-black-200 w-95 text-center rounded-[5px]">
          <h1 className="text-4xl font-semibold mb-5">OAuth Demo</h1>

          <form
            action={async () => {
              "use server"
              await signIn("github")
            }}
          >
            <button className="w-full bg-orange-500 text-white py-3 text-3xl rounded-[5px]">
              Sign in with GitHub
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex items-center justify-center bg-orange-300">
      <div className=" bg-white p-8 border border-black-200 w-140 text-center rounded-[5px]">
        <h1 className="text-3xl font-semibold mb-6">Profile</h1>

        <img
          src={session.user?.image || ""}
          alt="profile"
          className="w-60 h-60 mx-auto mb-5 border-4 border-black-200 "
        />

        <div className="text-3xl text-base text-left mb-6">
          <p><span className="text-3xl font-medium">Name: {session.user?.name}</span></p>
          <p><span className="text-3xl font-medium">Email: {session.user?.email} </span></p>
        </div>

      </div>
    </div>
  )
}