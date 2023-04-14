import PostSuccessfullModal from "@/sections/home/PostSuccessfullModal"
import { createContext, useState } from "react"
import React from "react"

type TwitterAccount = {
  name: string
  username: string
  avatarUrl: string
}

type TwitterAccountContextType = {
  account: TwitterAccount | undefined
  connectAccount: () => void
  disconnectAccount: () => void

  tweetToPost: string | undefined
  setTweetToPost: (tweet: string) => void
  postTweet: () => void
}

const TwitterAccountContext = createContext<TwitterAccountContextType>({
  account: undefined,
  connectAccount: () => {},
  disconnectAccount: () => {},

  tweetToPost: undefined,
  setTweetToPost: () => {},
  postTweet: () => {},
})

const TwitterAccountProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [account, setAccount] = useState<TwitterAccount | undefined>()
  const [tweetToPost, setTweetToPost] = useState<string | undefined>()
  const [modalOpen, setModalOpen] = useState(false)

  const connectAccount = () => {
    setAccount({
      name: "John Doe",
      username: "johndoe",
      avatarUrl: "https://picsum.photos/100",
    })
  }

  const disconnectAccount = () => {
    setAccount(undefined)
  }

  const postTweet = () => {
    console.log("Tweet posted: ", tweetToPost)
    setTweetToPost("") // optional
    setModalOpen(true)
  }

  return (
    <TwitterAccountContext.Provider
      value={{
        account,
        connectAccount,
        disconnectAccount,

        tweetToPost,
        setTweetToPost,
        postTweet,
      }}
    >
      {children}
      {modalOpen && (
        <PostSuccessfullModal handleClose={() => setModalOpen(false)} />
      )}
    </TwitterAccountContext.Provider>
  )
}

export {
  TwitterAccountContext as TwitterContext,
  TwitterAccountProvider as TwitterProvider,
}
