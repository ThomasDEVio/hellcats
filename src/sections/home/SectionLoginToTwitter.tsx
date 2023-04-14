import HomeSectionHeader from "@/components/HomeSectionHeader"
import useTwitterAccount from "@/hooks/useTwitterAccount"
import { Avatar, Box, Button, Card, Stack, Typography } from "@mui/material"

/* eslint-disable react/no-unstable-nested-components  */

function LoginToTwitterSection(props:any) {
  const { url } = props
  const { account, connectAccount, disconnectAccount } = useTwitterAccount()

  const handleClick = () => {
    //rediret user to twitter login page
    window.location.href = url;
    // if (account) {
    //   disconnectAccount()
    // } else {
    //   connectAccount()
    // }
  }

  const NotLoggedInView = () => {
    return (
      <>
        <Typography color="primary">
          Please login to your Twitter account for authorization
        </Typography>

        <Button
          onClick={handleClick}
          variant="contained"
          color="info"
          sx={{ px: { md: 2, lg: 7 }, whiteSpace: "nowrap" }}
        >
          Login to Twitter
        </Button>
      </>
    )
  }

  const LoggedInView = () => {
    return (
      <>
        <Typography color="primary">
          You are connected to your Twitter account
        </Typography>

        <Button
          onClick={handleClick}
          startIcon={<Avatar src={account?.avatarUrl} />}
          size="small"
          color="info"
        >
          {account?.name}
        </Button>
      </>
    )
  }

  return (
   <Box>
      <HomeSectionHeader
        step={1}
        title="Are you ready to RaiseHell and be rewarded?"
      />

      <Card sx={{ py: 2.2, px: 3, mt: 3 }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems="center"
          justifyContent="space-between"
          spacing={2}
          textAlign={{ xs: "center", md: "start" }}
        >
          {account ? <LoggedInView /> : <NotLoggedInView />}
        </Stack>
      </Card>
    </Box>
  )
}

export default LoginToTwitterSection
