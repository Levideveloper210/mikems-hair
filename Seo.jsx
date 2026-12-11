import { useEffect } from "react";

const set = (sel, value) => document.querySelector(sel)?.setAttribute("content", value);

export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = title;
    set('meta[name="description"]', description);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', description);
  }, [title, description]);
  return null;
}
