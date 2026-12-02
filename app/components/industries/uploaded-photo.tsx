type Props={image:string;scene?:number;label:string;className?:string};
export default function UploadedPhoto({image,label,className=""}:Props){return <div role={image?"img":undefined} aria-label={image?label:undefined} className={className} style={{backgroundImage:image?`url("${image}")`:"none",backgroundPosition:"center",backgroundSize:"cover",backgroundRepeat:"no-repeat"}}/>;}
