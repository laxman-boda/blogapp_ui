export default function LikeButton({liked, count = 0}){
    return (
        <span className={`like-wrap ${liked ? "liked" : ''}`}>
            ❤️
            <span className="like-count">{count}</span>
        </span>
    )
}