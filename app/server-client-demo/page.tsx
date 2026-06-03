import Counter from "../components/Counter";
import ServerInfo from "../components/ServerInfo";

export default function SerevrClientDemo() {
    return (
        <div>
            <main>
                <h1 className="text-3xl font-bold">Server Info</h1>
                <ServerInfo />
                <Counter />
            </main>
        </div>
    );
}
