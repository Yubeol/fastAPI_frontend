import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
    getTodos,
    createTodo,
    updateTodo,
    toggleTodo,
    deleteTodo
} from "../apis/todo.api";

export default function useTodos() {
    const queryClient = useQueryClient();

    const todos = useQuery({
        queryKey: ["todos"],
        queryFn: getTodos
    });

    const create = useMutation({
        mutationFn: createTodo,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["todos"]
            });
        }
    });

    const update = useMutation({
        mutationFn: updateTodo,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["todos"]
            });
        }
    });

    const toggle = useMutation({
        mutationFn: toggleTodo,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["todos"]
            });
        }
    });

    const remove = useMutation({
        mutationFn: deleteTodo,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["todos"]
            });
        }
    });

    return { todos, create, update, toggle, remove };
}