import { useEffect, useState } from "react";
import axios from "axios";

function Table() {
	
	const [vagoes, setVagoes] = useState([]);

	async function buscarDados() {
			const api = "https://gbm-api.apigbmtech.com/api/v1/fips/wagonsByDay";

			const params = {
				startDate: "01/01/2024",
				endDate: "31/12/2025",
			};
			
			const auth = {
				username: "jorge.paciullo@agfips.com.br",
				password: "5iPs7g6@",
			};

			const resposta = await axios.get(api, {
				params,
				auth,
			});
			
			console.log("Dados da API:", resposta.data);
			setVagoes(resposta.data);
		}

	useEffect(() => {
		
		buscarDados();
	}, []);

  return (
    <table className="w-[100%] font-[Saira] border-gray border-[1px] rounded-[8px]">
      <thead className="border-[1px] rounded-[8px]">
        <tr className="bg-[#E3E2E2]">
            <th className="p-3 text-left border-b">Data</th>
            <th className="p-3 text-left border-b">Terminal</th>
            <th className="p-3 text-left border-b">Margem</th>
            <th className="p-3 text-left border-b">Estação</th>
            <th className="p-3 text-left border-b">Cidade</th>
            <th className="p-3 text-left border-b">Ferrovia</th>
            <th className="p-3 text-left border-b">Moega</th>
            <th className="p-3 text-left border-b">Produto</th>
            <th className="p-3 text-left border-b">Tipo de Produto</th>
            <th className="p-3 text-left border-b">Tipo de Operação</th>
            <th className="p-3 text-left border-b">Realizado</th>
        </tr>
      </thead>

		<tbody>
			{vagoes.map((item, index) => (
				<tr key={index} className="border-b">
					<td className="px-1 py-2">{item?.date}</td>
					<td className="px-1 py-2">{item?.terminal}</td>
					<td className="px-1 py-2">{item?.shore}</td>
					<td className="px-1 py-2">{item?.station}</td>
					<td className="px-1 py-2">{item?.city}</td>
					<td className="px-1 py-2">{item?.railroad}</td>
					<td className="px-1 py-2">{item?.warehouse}</td>
					<td className="px-1 py-2">{item?.product}</td>
					<td className="px-1 py-2 text-right">{item?.productType}</td>
					<td className="px-1 py-2 text-right">{item?.OperationType}</td>
					<td className="px-1 py-2">{item?.realized}</td>
				</tr>
			))}
		</tbody>
    </table>
  );
}

export default Table;