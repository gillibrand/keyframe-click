import astroSrc from "@images/astro.png";
import heartSrc from "@images/heart.png";
import "./Preview.css";
import { Graphic } from "./previewTypes";

interface Props {
  graphic: Graphic;

  /** The text to show. Only used by the "text" graphic. */
  text: string;
}

/** The sample graphic that a preview animates. It does not animate itself. */
export function PreviewGraphic({ graphic, text }: Props) {
  switch (graphic) {
    case "ball":
      return <div className="Preview__ball" />;

    case "heart":
      return <img src={heartSrc} className="Preview__heart" alt="" />;

    case "text":
      return <div className="Preview__text">{text}</div>;

    case "astro":
    default:
      return <img src={astroSrc} className="Preview__astro" alt="" />;
  }
}
