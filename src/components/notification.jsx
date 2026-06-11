import {
    Card,
    CardContent,
    Typography,
    Chip,
  } from "@mui/material";
  
  export default function NotificationCard({
    notification,
    viewed,
    onClick,
  }) {
    return (
      <Card
        sx={{ mb: 2 }}
        onClick={onClick}
      >
        <CardContent>
          <Typography variant="h6">
            {notification.Message}
          </Typography>
  
          <Chip
            label={notification.Type}
            sx={{ mr: 1 }}
          />
  
          {!viewed && (
            <Chip
              label="NEW"
              color="error"
            />
          )}
  
          <Typography
            variant="body2"
            sx={{ mt: 1 }}
          >
            {notification.Timestamp}
          </Typography>
        </CardContent>
      </Card>
    );
  }