"use client"

import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {useState} from "react";

interface Props {
    children: React.ReactNode
}

export const queryClient = new QueryClient();

function QueryProvider({ children }: Props) {
    const [client] = useState(queryClient);
    return (
        <QueryClientProvider client={client}>
            { children }
        </QueryClientProvider>
    );
}

export default QueryProvider;