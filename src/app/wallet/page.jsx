import React from 'react';
import { ArrowLeft, Wallet, TrendingUp, Gift, History, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';


const WalletPage = () => {
  // const navigate = useNavigate();
  const balance = 250;
  
  const transactions = [
    { id: 1, type: 'credit', amount: 100, description: 'Referral bonus - 10 friends', date: '2 days ago' },
    { id: 2, type: 'credit', amount: 50, description: 'Welcome bonus', date: '5 days ago' },
    { id: 3, type: 'credit', amount: 100, description: 'Shopping cashback', date: '1 week ago' }
  ];

  const handleWithdraw = () => {
    toast({
      title: "Withdraw funds",
      description: "Feature coming soon!"
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <Toaster />
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          {/* <button
            // onClick={() => navigate('/')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          > */}
          <a href='/' className="p-2 hover:bg-gray-100 rounded-full transition-colors">

            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </a>
          {/* </button> */}
          <div>
            <h1 className="text-xl font-bold text-gray-900">My Wallet</h1>
            <p className="text-sm text-gray-500">Cashback & rewards</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Balance Card */}
        <Card className="border-0 bg-gradient-to-r from-[#FBC02D] to-[#F9A825] text-white">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 mb-2">Available Balance</p>
                <h2 className="text-5xl font-bold">₹{balance}</h2>
                <p className="text-white/80 mt-2">Keep shopping to earn more!</p>
              </div>
              <Wallet className="w-24 h-24 text-white/20" />
            </div>
            <div className="mt-6 hidden gap-3">
              <Button
                // onClick={handleWithdraw}
                className="bg-white text-[#FBC02D] hover:bg-gray-100 font-semibold rounded-xl flex-1"
              >
                Withdraw to Bank
              </Button>
              <Button
                // onClick={() => navigate('/')}
                className="bg-white/20 hover:bg-white/30 text-white font-semibold rounded-xl flex-1"
              >
                Use for Shopping
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Earning Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-2 border-gray-100 hover:border-[#FBC02D] transition-colors cursor-pointer">
            <CardContent className="p-6 text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900">Refer & Earn</h4>
              <p className="text-sm text-gray-600">Get ₹10 for each friend</p>
              <Badge className="bg-green-100 text-green-700">Active</Badge>
            </CardContent>
          </Card>

          <Card className="border-2 border-gray-100 hover:border-[#FBC02D] transition-colors cursor-pointer">
            <CardContent className="p-6 text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900">Shopping Cashback</h4>
              <p className="text-sm text-gray-600">Up to 5% on every order</p>
              <Badge className="bg-blue-100 text-blue-700">Active</Badge>
            </CardContent>
          </Card>

          <Card className="border-2 border-gray-100 hover:border-[#FBC02D] transition-colors cursor-pointer">
            <CardContent className="p-6 text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center">
                <Plus className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900">Daily Rewards</h4>
              <p className="text-sm text-gray-600">Complete tasks & earn</p>
              <Badge className="bg-purple-100 text-purple-700">Coming Soon</Badge>
            </CardContent>
          </Card>
        </div>

        {/* Transaction History */}
        <Card className="border-2 border-gray-100">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <History className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-bold text-gray-900">Transaction History</h3>
            </div>
            
            <div className="space-y-4">
              {transactions.map((txn) => (
                <div key={txn.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      txn.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      <TrendingUp className={`w-6 h-6 ${
                        txn.type === 'credit' ? 'text-green-600' : 'text-red-600'
                      }`} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{txn.description}</p>
                      <p className="text-sm text-gray-500">{txn.date}</p>
                    </div>
                  </div>
                  <div className={`text-right ${
                    txn.type === 'credit' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <p className="font-bold text-lg">
                      {txn.type === 'credit' ? '+' : '-'}₹{txn.amount}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default WalletPage;