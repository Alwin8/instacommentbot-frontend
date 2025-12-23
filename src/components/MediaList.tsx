import MediaListItem from "./MediaListItem";
interface Media {
    caption: string;
    thumbnail_url:string;
    timestamp:string;
    id:string;
}

interface Props{
    list: Media[]
    onSave:(commentDict:{},media_id:string)=>void
    uid:string
}

function MediaList(props:Props){
    return (
        <div className="container">
            {props.list.map((media) => (
                <MediaListItem media={media} uid={props.uid} onSave={(commentDict,media_id)=>props.onSave(commentDict,media_id)}></MediaListItem>
            ))}
        </div>
    );
}

export default MediaList;