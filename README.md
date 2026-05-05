# Workers example

### Building and running the server container

```sh
docker build -t node-benchmark-server .

docker run -d --name my-running-server --cpus="2.0" --memory="1g" -p 3000:3000 node-benchmark-server
```
