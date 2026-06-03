export default function ServerInfo() {
    const serverTime = new Date().toLocaleTimeString();

    return (
        <div>
            <h1 className="text-3xl font-bold">Server Time: {serverTime}</h1>
        </div>
    );
}
