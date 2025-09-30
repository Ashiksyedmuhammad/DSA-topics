class Graph{
    constructor(){
        this.adjList = []
    };
    addvertex(vertex){
        if(!this.adjList[vertex]){
            this.adjList[vertex] = []
        }
    };
    addEdge(vertex1, vertex2){
        if(!this.adjList[vertex1]) this.addvertex(vertex1);
        if(!this.adjList[vertex2]) this.addvertex(vertex2);

        this.adjList[vertex1].push(vertex2);
        this.adjList[vertex2].push(vertex1)
    };
    
}