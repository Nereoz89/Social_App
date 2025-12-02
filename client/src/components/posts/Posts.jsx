import "./posts.scss";
import Post from "../post/Post";
import { useQuery } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import { CircleLoader } from "react-spinners";

function Posts({ userId }) {
  const { isLoading, error, data } = useQuery({
    queryKey: ["posts"],
    queryFn: () => makeRequest.get("/posts?userid=" + userId).then((res) => res.data),
  });

  return (
    <div className="posts">
      {error ? (
        <div>Errore nel caricamento dei post.</div>
      ) : isLoading ? (
        <CircleLoader />
      ) : (
        data.map((post) => <Post post={post} key={post.id} />)
      )}
    </div>
  );
}

export default Posts;
