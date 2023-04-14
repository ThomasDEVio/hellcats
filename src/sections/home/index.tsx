import { Box, Stack } from "@mui/material"
import LoginToTwitterSection from "./SectionLoginToTwitter"
import PostTweetSection from "./SectionPostTweet"
import SelectNftSection from "./SectionSelectNft"

export default function HomeSection(props:any) {
  const {url} = props
  return (
    <Stack
      sx={{ mt: 6, mb: 10, pl: { xs: 0, md: 3 } }}
      direction={{ xs: "column", md: "row" }}
      spacing={{ xs: 6, md: 12 }}
    >
      <Box>
        <LoginToTwitterSection url={url} />
        <SelectNftSection />
      </Box>

      <PostTweetSection />
    </Stack>
  )
}
