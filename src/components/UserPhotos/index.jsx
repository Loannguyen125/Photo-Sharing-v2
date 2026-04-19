import React, { useState, useEffect } from "react";
import { Typography, CircularProgress, Divider, Box, Card, CardMedia, CardContent } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

export default function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchModel(`http://localhost:8081/api/photo/photosOfUser/${userId}`)
      .then((result) => {
        setPhotos(result.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [userId]);

  if (loading) return <Box display="flex" justifyContent="center" m={4}><CircularProgress /></Box>;
  if (photos.length === 0) return <Typography m={2}>Người dùng này chưa có ảnh.</Typography>;

  return (
    <Box style={{ padding: '10px' }}>
      {photos.map((photo) => (
        <Card key={photo._id} style={{ marginBottom: '30px', border: '1px solid #ddd' }}>
          <Box p={2}>
             <Typography variant="subtitle2" color="textSecondary">
               Ngày đăng: {new Date(photo.date_time).toLocaleString()}
             </Typography>
          </Box>

          <CardMedia
            component="img"
            // QUAN TRỌNG: Đường dẫn phải bắt đầu bằng /images/
            image={`/images/${photo.file_name}`}
            alt="User Photo"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />

          <CardContent>
            <Typography variant="h6" gutterBottom>Bình luận</Typography>
            <Divider />
            {photo.comments && photo.comments.length > 0 ? (
              photo.comments.map((c) => (
                <Box key={c._id} mt={2} mb={2} pl={2} borderLeft="3px solid #3f51b5">
                  <Typography variant="body2">
                    <Link to={`/users/${c.user._id}`} style={{ fontWeight: 'bold', textDecoration: 'none', color: '#3f51b5' }}>
                      {c.user.first_name} {c.user.last_name}
                    </Link>
                    <span style={{ color: '#888', marginLeft: '10px' }}>
                      ({new Date(c.date_time).toLocaleString()})
                    </span>
                  </Typography>
                  <Typography variant="body1" style={{ marginTop: '5px' }}>
                    {c.comment}
                  </Typography>
                </Box>
              ))
            ) : (
              <Typography variant="body2" color="textSecondary" mt={1}>Chưa có bình luận nào.</Typography>
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}