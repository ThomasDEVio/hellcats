import Iconify from "@/components/Iconify"
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material"

function PostSuccessfullModal({ handleClose }: { handleClose: () => void }) {
  return (
    <Dialog
      open={true}
      onClose={handleClose}
      maxWidth={false}
      sx={{ maxWidth: 375, margin: "0 auto", textAlign: "center" }}
    >
      <Box display="flex" justifyContent="end">
        <IconButton onClick={handleClose}>
          <Iconify icon="bx:bx-x" width={38} height={38} />
        </IconButton>
      </Box>

      <DialogContent sx={{ pt: 1 }}>
        <Typography
          sx={(theme) => ({ fontFamily: theme.typography.h1.fontFamily })}
        >
          Thanks for sharing
        </Typography>

        <Typography
          textTransform="uppercase"
          sx={{ color: "info.main", my: 3 }}
        >
          Your tweet has been successfully published
        </Typography>

        <Box sx={{ px: 2 }}>
          <Button variant="contained" color="info" fullWidth>
            Make another Tweet
          </Button>

          <Button
            variant="outlined"
            fullWidth
            sx={{ mt: 1.5, fontWeight: "normal" }}
          >
            Finish process
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  )
}

export default PostSuccessfullModal
