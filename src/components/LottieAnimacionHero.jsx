import { Box } from '@mui/material';
import { Player } from '@lottiefiles/react-lottie-player';

function LottieAnimacionHero() {
  return (
    <Box sx={{ width: { xs: 180, sm: 220, md: 320 }, maxWidth: '100%' }}>
      <Player
        autoplay
        loop
        src="https://assets2.lottiefiles.com/packages/lf20_49rdyysj.json"
        style={{ width: '100%', height: 'auto' }}
      />
    </Box>
  );
}

export default LottieAnimacionHero;
