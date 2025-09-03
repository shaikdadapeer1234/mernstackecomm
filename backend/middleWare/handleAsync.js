export default (myErrorFun)=> (req, res, next) => {
         Promise.resolve(myErrorFun(req,res,next)).catch((error) => {
            next(error) })
        }