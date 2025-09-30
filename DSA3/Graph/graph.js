class Graph{
    constructor(){
        this.adjacencyList = {}
    };

    addVertex (vertex){
        if(!this.adjacencyList[vertex]){
            this.adjacencyList[vertex] = new Set()
        }
    };
    addEdge(vertex1, vertex2){
        if(!this.adjacencyList[vertex1]){
            this.addVertex(vertex1)
        };
        if(!this.adjacencyList[vertex2]){
            this.addVertex(vertex2)
        }
        this.adjacencyList[vertex1].add(vertex2);
        this.adjacencyList[vertex2].add(vertex1)

    };
    // check if an egde exist btw  two given vertices;

    hasEdge(vertex1, vertex2){
        return (
            this.adjacencyList[vertex1].has(vertex2) && this.adjacencyList[vertex2].has(vertex1)
        )
        
    };
    removeEdge(vertex1, vertex2){
        this.adjacencyList[vertex1].delete(vertex2);
        this.adjacencyList[vertex2].delete(vertex1);
    }
    print(){
        for(let vertex in this.adjacencyList){
            console.log(vertex + " -> " + [...this.adjacencyList[vertex]]);
            
        }
    }
    dfs(start, visit = new Set(),result = []){
        visit.add(start);
        result.push(start);
        console.log(start);

        for(let n of this.adjacencyList[start]){

            if(!visit.has(n)){
                this.dfs(n, visit, result)
            }
            
        };
        return result
    };
    bfs(start){

        let visited = new Set();
        let queue = [start];
        visited.add(start);


        while(queue.length > 0){
            let vertex = queue.shift();
            console.log(vertex);


            for(let n of this.adjacencyList[vertex]){
                if(!visited.has(n)){
                    visited.add(n);
                    queue.push(n)
                }
            }
            
        }
    }
};


// Create Graph
const graph = new Graph();
graph.addVertex('A');
graph.addVertex('B');
graph.addVertex('C');
graph.addVertex('D');
graph.addVertex('E');

// Add Edges
graph.addEdge('A', 'B');
graph.addEdge('A', 'C');
graph.addEdge('B', 'D');
graph.addEdge('C', 'E');
graph.addEdge('D', 'E');

graph.print();

// Check Edge Existence
console.log("Has Edge A-C?", graph.hasEdge("A", "C"));
console.log("Has Edge B-E?", graph.hasEdge("B", "E"));

// Perform DFS Traversal
console.log("\nDFS Traversal:");
graph.dfs('A');

// Perform BFS Traversal
console.log("\nBFS Traversal:");
graph.bfs('A');