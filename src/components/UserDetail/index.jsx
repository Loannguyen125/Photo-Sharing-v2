import React, { useState, useEffect } from "react";
import { Typography, Paper, CircularProgress, Alert, Divider, Button, Box } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

export default function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Lưu ý: URL phải khớp với Backend của bạn (có /api nếu cần)
        const result = await fetchModel(`http://localhost:8081/api/user/${userId}`);
        setUser(result.data);
      } catch (err) {
        setError("Không thể tải chi tiết người dùng.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [userId]);

  if (loading) return <Box display="flex" justifyContent="center" m={4}><CircularProgress /></Box>;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!user) return <Typography>Không tìm thấy dữ liệu.</Typography>;

  return (
    <Paper elevation={3} style={{ padding: '25px', margin: '10px' }}>
      <Typography variant="h3" color="primary" gutterBottom>
        {user.first_name} {user.last_name}
      </Typography>
      
      <Divider style={{ margin: '15px 0' }} />
      
      <Box mb={2}>
        <Typography variant="h6" color="textSecondary">Thông tin cá nhân</Typography>
        <Typography variant="body1"><strong>Vị trí:</strong> {user.location}</Typography>
        <Typography variant="body1"><strong>Nghề nghiệp:</strong> {user.occupation}</Typography>
      </Box>

      <Box mb={3} p={2} style={{ backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <Typography variant="h6" color="textSecondary">Mô tả</Typography>
        <Typography variant="body1" style={{ fontStyle: 'italic' }}>
          {/* Dùng dangerouslySetInnerHTML nếu description có chứa thẻ HTML như <i> */}
          <span dangerouslySetInnerHTML={{ __html: user.description }} />
        </Typography>
      </Box>
      
      <Button 
        variant="contained" 
        color="primary" 
        size="large"
        component={Link} 
        to={`/photos/${user._id}`}
      >
        XEM ẢNH
      </Button>
    </Paper>
  );
}