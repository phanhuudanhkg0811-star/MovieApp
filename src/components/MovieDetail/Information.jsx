import { currencyFormatter } from "../../libs/utils";
import Image from "../Image"
function Information({ info }) {
  console.log(info);
  return (
    <div>
      <p className="mb-4 text-[1.4vw] font-bold">Information</p>
      <div className="mb-4">
        <p className="font-bold">Original Name</p>
        <p>{info.original_title || info.original_name}</p>
      </div>
      <div className="mb-4">
        <p className="font-bold">Original Country</p>
        {(info.origin_country || []).map((countryCode) => (
          <img
            key={countryCode}
            src={`https://flagcdn.com/48x36/${countryCode.toLowerCase()}.png`}
            className="mr-1 mt-1 w-[1.4vw]"
          />
        ))}
      </div>
      <div className="mb-4">
        <p className="font-bold">Status</p>
        <p>{info.status}</p>
      </div>
      <div className="mb-4">
        <p className="font-bold">Budget</p>
        <p>{info.budget ? currencyFormatter(info.budget) : "N/A"}</p>
      </div>
      <div className="mb-4">
        <p className="font-bold">Revenue</p>
        <p>{info.revenue ? currencyFormatter(info.revenue) : "N/A"}</p>
      </div>
      {info?.networks && (
        <div className="mb-4">
          <p className="font-bold">Network</p>
          <Image src={`https://image.tmdb.org/t/p/w185${info.networks[0].logo_path}`} width={50} height={50}/>
        </div>
      )}
    </div>
  );
}

export default Information;
