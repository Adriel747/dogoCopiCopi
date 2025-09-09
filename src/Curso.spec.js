
describe("crear un curso vacio",()=>{
   it("crearun curso vacio",()=>{
      const nombre_curso = "";
      const max_estu = "16";
      const resul = creaCurso(nombre_curso,max_estu);
      expect(resul).toEqual();
   })
})

function creaCurso(nombre_curso,max_estu){
   if((nombre_curso === " ") && (max_estu <2)) {
      return false;

   }
}