import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest,{params :{authRoutes}}: any) {
  console.log(authRoutes); 
  return NextResponse.json({
        massage: "you are logged in "
     })
}