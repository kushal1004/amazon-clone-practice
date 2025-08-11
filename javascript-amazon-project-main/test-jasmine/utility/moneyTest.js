import { formatCurrency } from "../../js/utility/money.js";

describe('test Suite: formatCurrency', ()=>{
    it('converts cents into dollars',()=>{
        expect(formatCurrency(2000)).toEqual('20.00')
    });
    it('converts for 0',()=>{
        expect(formatCurrency(0)).toEqual('0.00')
    });
    it('copnverts for edge cases',()=>{
        expect(formatCurrency(4000.5)).toEqual('40.01')
    });
});

