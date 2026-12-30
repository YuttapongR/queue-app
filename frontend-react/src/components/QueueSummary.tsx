interface Props {
    totalQueue : number;
    totalpeople :number;
    latest: string;
}

function SumQ({totalQueue, totalpeople,latest} : Props){
    return(
        
        <div className="queue-info">

            <p>จำนวนคิวทั้งหมด: {totalQueue} คิว</p>
            <p>จำนวนคนทั้งหมด: {totalpeople} คน</p>
            <p>ล่าสุด: {latest}</p>

        </div>

    );

}

export default SumQ