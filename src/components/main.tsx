
export default function Main() {
    return (
        <div className="h-screen w-screen flex flex-col items-center">
            <section className="flex flex-row pl-[10vw] pt-[10vh]">
                <div className="flex flex-col pr-[5vw]">
                    <h1 className="text-4xl">Welcome!</h1>
                    <p className="">I'm an ML engineer and enthusiast of startups</p>
                </div>
                <img className="w-[50vh] h-[50vh]" src="/home_apresentation.jpg" alt="Eu" />
            </section>
            <section className="pb-[10vh]">
                <h1>Projects</h1>
                <div className="flex flex-row ml-[4vw] w-[100vw] text-white ">
                    <div className="flex flex-col w-[20vw] bg-sky-900">
                        <img className="" src="" alt="Imagem projeto"  />
                        <p>Máquina do Tempo</p>
                        <p>Vou fazer uma máquina do tempo, encher ela de boldo vou voltar pro passado e reviver tudo de novo, vou pros anos 70 encontrar com o meu sogro e fumar um baseado mais bolado que o outro</p>
                    </div>
                </div>
            </section>
            <section>
                <h1>Skills</h1>
            </section>
            <section>
                <h1>Iniciatives</h1>
            </section>
        </div>
    );
}