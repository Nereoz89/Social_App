import "./profile.scss";
import FacebookTwoToneIcon from "@mui/icons-material/FacebookTwoTone";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import TwitterIcon from "@mui/icons-material/Twitter";
import PlaceIcon from "@mui/icons-material/Place";
import LanguageIcon from "@mui/icons-material/Language";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Posts from "../../components/posts/Posts";
import Update from "../../components/update/Update";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import { useLocation } from "react-router";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/authContext";

const Profile = () => {
  const [openUpdate, setOpenUpdate] = useState(false);

  const { currentUser } = useContext(AuthContext);

  const userId = parseInt(useLocation().pathname.split("/")[2]);

  const isValidUserId = !isNaN(userId);

  const {
    isLoading,
    error,
    data: userData,
  } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => makeRequest.get("/users/find/" + userId).then((res) => res.data),
    enabled: isValidUserId,
  });

  const { isLoading: rIsLoading, data: relationshipData } = useQuery({
    queryKey: ["relationship", userId],
    queryFn: () => makeRequest.get("/relationships?followeduserid=" + userId).then((res) => res.data),
    enabled: isValidUserId,
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (following) => {
      if (following) return makeRequest.delete("/relationships?userid=" + userId);
      return makeRequest.post("/relationships", { followeduserid: userId });
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["relationship", userId] });
    },
  });

  const isFollowing = relationshipData && currentUser ? relationshipData.includes(currentUser.id) : false;

  const handleFollow = () => {
    mutation.mutate(isFollowing);
  };

  if (!isValidUserId) {
    return <div className="profile">Errore: ID utente non valido nell'URL.</div>;
  }

  if (isLoading) return <div className="profile">Caricamento dati utente...</div>;
  if (error) return <div className="profile">Errore: {error.message}</div>;

  const timestamp = new Date().getTime();

  return (
    <div className="profile">
      <>
        <div className="images">
          <img src={`/upload/${userData.coverPic}?t=${timestamp}`} alt="" className="cover" />
          <img src={`/upload/${userData.profilePic}?t=${timestamp}`} alt="" className="profilePic" />
        </div>
        <div className="profileContainer">
          <div className="uInfo">
            <div className="left">
              <a href="http://facebook.com">
                <FacebookTwoToneIcon fontSize="large" />
              </a>
              <a href="http://facebook.com">
                <InstagramIcon fontSize="large" />
              </a>
              <a href="http://facebook.com">
                <TwitterIcon fontSize="large" />
              </a>
              <a href="http://facebook.com">
                <LinkedInIcon fontSize="large" />
              </a>
              <a href="http://facebook.com">
                <PinterestIcon fontSize="large" />
              </a>
            </div>
            <div className="center">
              <span>{userData.name}</span>
              <div className="info">
                <div className="item">
                  <PlaceIcon />
                  <span>{userData.city}</span>
                </div>
                <div className="item">
                  <LanguageIcon />
                  <span>{userData.website}</span>
                </div>
              </div>

              {rIsLoading || mutation.isLoading ? (
                <button disabled>Caricamento...</button>
              ) : userId === currentUser.id ? (
                <button onClick={() => setOpenUpdate(true)}>Update</button>
              ) : (
                <button onClick={handleFollow}>{isFollowing ? "Following" : "Follow"}</button>
              )}
            </div>
            <div className="right">
              <EmailOutlinedIcon />
              <MoreVertIcon />
            </div>
          </div>
          <Posts userId={userId} />
        </div>
      </>
      {openUpdate && <Update setOpenUpdate={setOpenUpdate} userData={userData} />}
    </div>
  );
};

export default Profile;
