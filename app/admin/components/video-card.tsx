import Image from "next/image";
import Link from "next/link";
import { formatViews, videos } from "../data";

export function VideoCard({ video }: { video: (typeof videos)[number] }) {
  return (
    <Link className="video-card" href={`/admin/videos/${video.id}`}>
      <div className="video-cover">
        <Image
          src={video.image}
          alt=""
          fill
          sizes="(max-width: 640px) 140px, (max-width: 1100px) 240px, 260px"
        />
        <span className="video-duration">{video.duration}</span>
      </div>
      <strong>{video.title}</strong>
      <span className="video-views">{formatViews(video.views)} просмотров</span>
    </Link>
  );
}
