#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <functional>
#include <iostream>
#include <map>
#include <set>
#include <vector>
using namespace std;
using RowMask=unsigned __int128;
struct Fac {
    vector<int> cols;
    int mask,interval;
    RowMask alignment;
};
struct Work{
    int r,m,U;
    vector<Fac> F;
    vector<int> id;
    map<int,vector<int>> skeletons;
    long long states=0,branches=0,heads=0,none=0,closurePairs=0,grew=0,filled=0,direct=0,seeds=0;
    int maxBranch=0;
    Work(int rr,int mm):r(rr),m(mm),U((1<<m)-1),id(1<<m,-1){
        // Deliberately enumerate facets and covering pairs by column bit subsets,
        // not by the same tuple loop as the published verifier.
        for(int A=0;A<=U;A++)if(__builtin_popcount(unsigned(A))==r){
            vector<int> T;
            RowMask align=0;
            for(int x=0;x<m;x++)if(A>>x&1){align|=RowMask(1)<<(m*T.size()+x);T.push_back(x);}
            int interval=(1<<(T.back()+1))-(1<<T.front());
            id[A]=F.size();F.push_back({T,A,interval,align});
        }
    }
    bool aligned(int a,int b){return F[a].alignment&F[b].alignment;}
    const vector<int>& skeleton(int s){
        auto f=skeletons.find(s);if(f!=skeletons.end())return f->second;
        vector<int> available,a;
        for(int j=0;j<m;j++)if(s>>j&1)available.push_back(j);
        function<void(int,int,int)> pick=[&](int p,int k,int T){
            if(k==0){assert(id[T]>=0);a.push_back(id[T]);return;}
            for(int p2=p;p2+k<=int(available.size());p2++)pick(p2+1,k-1,T|(1<<available[p2]));
        };
        pick(0,r,0);
        return skeletons.emplace(s,a).first->second;
    }
    vector<int> targets(int a,int b,int s){
        auto const& x=skeleton(s&F[a].interval);
        auto const& y=skeleton(s&F[b].interval);
        vector<int> T(x.begin(),x.end());
        T.insert(T.end(),y.begin(),y.end());sort(T.begin(),T.end());
        T.erase(unique(T.begin(),T.end()),T.end());
        return T;
    }
    bool seedGrows(int a,int b,int h){
        for(int p:{a,b}){
            auto& P=F[p];auto& H=F[h];
            if((P.mask|H.mask)!=U&&aligned(p,h)&&(H.mask&~P.mask&P.interval))return true;
        }
        return false;
    }
    bool covers(const set<int>& found,const vector<int>& T){
        return all_of(T.begin(),T.end(),[&](int c){return found.count(c);});
    }
    bool saturate(set<int>& cur,int a,int b,const vector<int>& T){
        if(covers(cur,T)){filled++;return true;}
        vector<int> queue(cur.rbegin(),cur.rend());
        for(int h:queue)if(seedGrows(a,b,h)){grew++;return true;}
        for(int j=0;j<int(queue.size());j++){
            int x=queue[j];
            for(int i=j-1;i>=0;i--){
                int y=queue[i];
                int sub=F[x].mask|F[y].mask;
                if(sub==U||!aligned(x,y))continue;
                closurePairs++;
                for(int q:targets(x,y,sub))if(cur.insert(q).second){
                    queue.push_back(q);
                    if(seedGrows(a,b,q)){grew++;return true;}
                }
                if(covers(cur,T)){filled++;return true;}
            }
        }
        return false;
    }
    vector<int> matrixHead(int a,int b,int p,bool left){
        vector<int> A=F[a].cols,B=F[b].cols;
        if(left){
            for(int &z:A)z=m-1-z;
            for(int &z:B)z=m-1-z;
            reverse(A.begin(),A.end());
            reverse(B.begin(),B.end());
            p=r-1-p;
        }
        assert(A[p]==B[p]&&A[p+1]!=B[p+1]);
        const int y=min(A[p+1],B[p+1]);
        const int z=max(A[p+1],B[p+1]);
        int bestJ=-1,bestT=0,coef=0,uniqueLead=0;
        using Mon=array<uint8_t,120>;
        Mon best{};
        // Form heads of all individual noncancelled Laplace summands.
        // The sign of a diagonal cofactor itself is +1.
        for(int v:{0,1}){
            const vector<int>& R=(v==0?A:B),&S=(v==0?B:A);
            for(int j=0;j<r;j++)if(j!=p){
                Mon f{};
                f[p*m+R[j]]++;
                for(int k=0;k<r;k++)if(k!=p){
                    int slot=k-(k>p);
                    int x=R[slot+(slot>=j)],u=S[slot+(slot>=p)];
                    f[k*m+x]++;f[k*m+u]++;
                }
                int sign=((p+j+v)%2?-1:1);
                if(bestJ<0||f>best){
                    bestJ=j;bestT=v;best=f;uniqueLead=1;coef=sign;
                }else if(f==best){uniqueLead++;coef+=sign;}
            }
        }
        assert(uniqueLead==1&&abs(coef)==1);
        assert((bestT?B:A)[bestJ]==y&&bestJ==p+1);
        assert(best[p*m+y]==1&&best[(p+1)*m+z]==1&&best[(p+1)*m+A[p]]==1);
        heads++;
        // Independently extract every divisor from coordinate multiplicities of
        // the winning product, not from the manuscript's row-choice formula.
        vector<int> Q;
        function<void(int,int,int)> choose=[&](int i,int below,int h){
            if(i==r){
                int normal=h;
                if(left){
                    normal=0;
                    for(int j=0;j<m;j++)if(h>>j&1)normal|=1<<(m-1-j);
                }
                assert(id[normal]>=0);
                Q.push_back(id[normal]);return;
            }
            for(int j=below+1;j<m;j++)if(best[i*m+j])choose(i+1,j,h|1<<j);
        };
        choose(0,-1,0);
        assert(!Q.empty());
        vector<int> manual;
        function<void(int,int,int)> shape=[&](int i,int below,int h){
            if(i==r){
                int normal=h;
                if(left){
                    normal=0;
                    for(int j=0;j<m;j++)if(h>>j&1)normal|=1<<(m-1-j);
                }
                manual.push_back(id[normal]);return;
            }
            if(i==p){if(y>below)shape(i+1,y,h|1<<y);return;}
            if(i==p+1){if(z>below)shape(i+1,z,h|1<<z);return;}
            if(A[i]>below)shape(i+1,A[i],h|1<<A[i]);
            if(B[i]!=A[i]&&B[i]>below)shape(i+1,B[i],h|1<<B[i]);
        };
        shape(0,-1,0);
        sort(Q.begin(),Q.end());sort(manual.begin(),manual.end());
        assert(Q==manual);
        return Q;
    }
    void best(int a,int b,const set<int>& M,vector<int>& answer){
        auto &x=F[a].cols,&y=F[b].cols;
        assert(aligned(a,b)&&(F[a].mask|F[b].mask)==U);
        for(int i=r-1;i>=0;i--)if(x[i]==y[i]){
            for(int d:{1,-1})if(0<=i+d&&i+d<r&&x[i+d]!=y[i+d]){
                auto D=matrixHead(a,b,i,d<0);
                if(!answer.empty()&&answer.size()<=D.size())continue;
                if(any_of(D.begin(),D.end(),[&](int j){return M.count(j);}))continue;
                answer=D;
            }
        }
    }
    void prove(int a,int b,set<int> M,const vector<int>& T,set<set<int>>& visited){
        if(saturate(M,a,b,T)||!visited.insert(M).second)return;
        states++;
        vector<int> B;
        best(a,b,M,B);
        if(B.empty()){
            for(auto x=M.rbegin();x!=M.rend();x++){
                for(auto y=next(x);y!=M.rend();y++)
                    if((F[*x].mask|F[*y].mask)==U&&aligned(*x,*y))best(*x,*y,M,B);
            }
        }
        if(B.empty()){none++;cerr<<"unresolved r="<<r<<" m="<<m<<"\n";assert(false);}
        maxBranch=max(maxBranch,int(B.size()));branches+=B.size();
        for(auto j=B.rbegin();j!=B.rend();j++){set<int> A=M;assert(A.insert(*j).second);prove(a,b,A,T,visited);}
    }
    void run(){
        for(int a=0;a<int(F.size());a++){
            int AM=F[a].mask;
            int missing=U^AM;
            for(int I=AM;I;I=(I-1)&AM){
                if(__builtin_popcount(unsigned(I))!=(2*r-m))continue;
                int b=id[missing|I];
                assert(b>=0);
                if(b<=a||!aligned(a,b))continue;
                seeds++;
                set<set<int>> seen;
                prove(a,b,{a,b},targets(a,b,U),seen);
            }
        }
        assert(none==0);
        cout<<"r="<<r<<" m="<<m<<" pairs "<<seeds<<" states "<<states<<" branches "<<branches
            <<" maxbranch "<<maxBranch<<" literal head comparisons "<<heads<<" lower pair applications "<<closurePairs
            <<" growth ends "<<grew<<" direct target "<<filled<<"\n";
    }
};
int main(){
    for(int r=3;r<=8;r++)for(int m=r+1;m<2*r;m++)Work(r,m).run();
}
