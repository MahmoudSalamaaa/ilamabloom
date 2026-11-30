import type {ReactNode} from "react";
import {metadata as parentMetadata} from "./metadata";
export const metadata=parentMetadata;
export default function ParentLayout({children}:{children:ReactNode}){return children}
