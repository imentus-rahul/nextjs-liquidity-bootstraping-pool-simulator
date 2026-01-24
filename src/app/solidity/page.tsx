'use client'

import { Code, AlertTriangle, BookOpen, ExternalLink, Shield, Layers, Cog } from 'lucide-react'

export default function SolidityPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Building Your Own LBP in Solidity</h1>
          <p className="text-gray-600 mt-2">
            Technical guide for implementing a Liquidity Bootstrapping Pool smart contract
          </p>
        </div>

        <div className="bg-amber-50 rounded-xl p-6 border border-amber-200 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
            <h2 className="text-lg font-bold text-amber-800">Important Disclaimer</h2>
          </div>
          <p className="text-amber-800">
            Building your own LBP from scratch is complex and requires extensive security auditing.
            For most use cases, we strongly recommend using established solutions like{' '}
            <strong>Balancer</strong>, <strong>Copper Launch</strong>, or <strong>Fjord Foundry</strong>.
            Only build custom if you have specific requirements not met by existing solutions.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Layers className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-900">Architecture Overview</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-medium text-blue-800">Pool Contract</h3>
              <p className="text-sm text-blue-700 mt-1">
                Holds tokens, manages swaps, tracks weights
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <h3 className="font-medium text-purple-800">Weight Controller</h3>
              <p className="text-sm text-purple-700 mt-1">
                Updates weights over time based on schedule
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="font-medium text-green-800">Swap Router</h3>
              <p className="text-sm text-green-700 mt-1">
                Handles user interactions and swap execution
              </p>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <pre className="text-sm text-gray-800 overflow-x-auto">
{`┌─────────────────────────────────────────────────────────┐
│                      User Interface                       │
└─────────────────────────┬───────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────┐
│                     Swap Router                          │
│  - Validates swaps                                       │
│  - Calculates amounts                                    │
│  - Handles slippage                                      │
└─────────────────────────┬───────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────┐
│                 LBP Pool Contract                        │
│  - Token balances                                        │
│  - Weight management                                     │
│  - Swap execution                                        │
│  - Fee collection                                        │
└─────────────────────────┬───────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────┐
│                Weight Controller                         │
│  - Time-based weight updates                            │
│  - Linear interpolation                                  │
│  - Access control                                        │
└─────────────────────────────────────────────────────────┘`}
            </pre>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Code className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-900">Core Math Implementation</h2>
          </div>

          <div className="mb-6">
            <h3 className="font-medium text-gray-900 mb-2">1. Spot Price Calculation</h3>
            <p className="text-sm text-gray-600 mb-4">
              The spot price formula for a weighted pool:
            </p>
            <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-green-400">
{`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

library LBPMath {
    uint256 constant BONE = 1e18;
    
    /// @notice Calculate spot price of tokenOut in terms of tokenIn
    /// @dev spotPrice = (balanceIn / weightIn) / (balanceOut / weightOut)
    function calcSpotPrice(
        uint256 balanceIn,
        uint256 weightIn,
        uint256 balanceOut,
        uint256 weightOut,
        uint256 swapFee
    ) internal pure returns (uint256) {
        uint256 numer = bdiv(balanceIn, weightIn);
        uint256 denom = bdiv(balanceOut, weightOut);
        uint256 ratio = bdiv(numer, denom);
        uint256 scale = bdiv(BONE, bsub(BONE, swapFee));
        return bmul(ratio, scale);
    }
    
    // Fixed-point math helpers
    function bmul(uint256 a, uint256 b) internal pure returns (uint256) {
        uint256 c0 = a * b;
        uint256 c1 = c0 + (BONE / 2);
        return c1 / BONE;
    }
    
    function bdiv(uint256 a, uint256 b) internal pure returns (uint256) {
        uint256 c0 = a * BONE;
        uint256 c1 = c0 + (b / 2);
        return c1 / b;
    }
    
    function bsub(uint256 a, uint256 b) internal pure returns (uint256) {
        require(b <= a, "SUB_UNDERFLOW");
        return a - b;
    }
}`}
              </pre>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-medium text-gray-900 mb-2">2. Swap Exact In Calculation</h3>
            <p className="text-sm text-gray-600 mb-4">
              Calculate output amount for a given input:
            </p>
            <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-green-400">
{`/// @notice Calculate token output for exact input
/// @dev amountOut = balanceOut * (1 - (balanceIn/(balanceIn+amountIn))^(wIn/wOut))
function calcOutGivenIn(
    uint256 balanceIn,
    uint256 weightIn,
    uint256 balanceOut,
    uint256 weightOut,
    uint256 amountIn,
    uint256 swapFee
) internal pure returns (uint256) {
    uint256 adjustedIn = bmul(amountIn, bsub(BONE, swapFee));
    uint256 newBalanceIn = balanceIn + adjustedIn;
    
    // ratio = balanceIn / newBalanceIn
    uint256 ratio = bdiv(balanceIn, newBalanceIn);
    
    // exponent = weightIn / weightOut  
    uint256 exponent = bdiv(weightIn, weightOut);
    
    // power = ratio^exponent (using logarithm approximation)
    uint256 power = bpow(ratio, exponent);
    
    // amountOut = balanceOut * (1 - power)
    return bmul(balanceOut, bsub(BONE, power));
}

/// @notice Fixed-point power function
/// @dev Uses exp(ln(base) * exp) for precision
function bpow(uint256 base, uint256 exp) internal pure returns (uint256) {
    require(base >= 1e6, "BASE_TOO_LOW");
    require(base <= (2 * BONE) - 1, "BASE_TOO_HIGH");
    
    uint256 whole = (exp / BONE) * BONE;
    uint256 remain = exp - whole;
    
    uint256 wholePow = bpowi(base, whole / BONE);
    
    if (remain == 0) {
        return wholePow;
    }
    
    uint256 partialResult = bpowApprox(base, remain, 1e10);
    return bmul(wholePow, partialResult);
}

/// @notice Integer power function
function bpowi(uint256 a, uint256 n) internal pure returns (uint256) {
    uint256 z = n % 2 != 0 ? a : BONE;
    for (n /= 2; n != 0; n /= 2) {
        a = bmul(a, a);
        if (n % 2 != 0) {
            z = bmul(z, a);
        }
    }
    return z;
}`}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="font-medium text-gray-900 mb-2">3. Weight Controller</h3>
            <p className="text-sm text-gray-600 mb-4">
              Time-based weight updates with linear interpolation:
            </p>
            <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-green-400">
{`contract WeightController {
    struct WeightConfig {
        uint256 startWeight;
        uint256 endWeight;
        uint256 startTime;
        uint256 endTime;
    }
    
    mapping(address => WeightConfig) public tokenWeights;
    
    /// @notice Get current weight for a token based on time
    function getCurrentWeight(address token) public view returns (uint256) {
        WeightConfig memory config = tokenWeights[token];
        
        if (block.timestamp <= config.startTime) {
            return config.startWeight;
        }
        
        if (block.timestamp >= config.endTime) {
            return config.endWeight;
        }
        
        // Linear interpolation
        uint256 elapsed = block.timestamp - config.startTime;
        uint256 duration = config.endTime - config.startTime;
        
        if (config.endWeight > config.startWeight) {
            uint256 weightIncrease = config.endWeight - config.startWeight;
            return config.startWeight + (weightIncrease * elapsed / duration);
        } else {
            uint256 weightDecrease = config.startWeight - config.endWeight;
            return config.startWeight - (weightDecrease * elapsed / duration);
        }
    }
    
    /// @notice Set weight schedule for LBP
    function setWeightSchedule(
        address token,
        uint256 startWeight,
        uint256 endWeight,
        uint256 startTime,
        uint256 endTime
    ) external onlyOwner {
        require(startTime < endTime, "INVALID_TIMES");
        require(startWeight > 0 && endWeight > 0, "ZERO_WEIGHT");
        require(startWeight <= 99e16 && endWeight <= 99e16, "WEIGHT_TOO_HIGH");
        
        tokenWeights[token] = WeightConfig({
            startWeight: startWeight,
            endWeight: endWeight,
            startTime: startTime,
            endTime: endTime
        });
    }
}`}
              </pre>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Cog className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-900">Main Pool Contract Structure</h2>
          </div>

          <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm text-green-400">
{`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract LiquidityBootstrappingPool is ReentrancyGuard, Ownable {
    using SafeERC20 for IERC20;
    
    IERC20 public immutable projectToken;
    IERC20 public immutable collateralToken;
    
    uint256 public projectTokenBalance;
    uint256 public collateralBalance;
    
    uint256 public startWeightProject;
    uint256 public endWeightProject;
    uint256 public startTime;
    uint256 public endTime;
    
    uint256 public swapFee;
    uint256 public constant MAX_FEE = 3e16; // 3%
    uint256 public constant BONE = 1e18;
    
    bool public isActive;
    
    event Swap(
        address indexed user,
        address tokenIn,
        address tokenOut,
        uint256 amountIn,
        uint256 amountOut
    );
    
    event WeightUpdate(uint256 projectWeight, uint256 collateralWeight);
    
    constructor(
        address _projectToken,
        address _collateralToken,
        uint256 _startWeightProject,
        uint256 _endWeightProject,
        uint256 _duration,
        uint256 _swapFee
    ) {
        require(_swapFee <= MAX_FEE, "FEE_TOO_HIGH");
        
        projectToken = IERC20(_projectToken);
        collateralToken = IERC20(_collateralToken);
        startWeightProject = _startWeightProject;
        endWeightProject = _endWeightProject;
        startTime = block.timestamp;
        endTime = block.timestamp + _duration;
        swapFee = _swapFee;
    }
    
    /// @notice Initialize pool with tokens
    function initialize(
        uint256 projectAmount,
        uint256 collateralAmount
    ) external onlyOwner {
        require(!isActive, "ALREADY_ACTIVE");
        
        projectToken.safeTransferFrom(msg.sender, address(this), projectAmount);
        collateralToken.safeTransferFrom(msg.sender, address(this), collateralAmount);
        
        projectTokenBalance = projectAmount;
        collateralBalance = collateralAmount;
        isActive = true;
    }
    
    /// @notice Get current weights based on time
    function getCurrentWeights() public view returns (uint256 weightProject, uint256 weightCollateral) {
        if (block.timestamp >= endTime) {
            return (endWeightProject, BONE - endWeightProject);
        }
        
        if (block.timestamp <= startTime) {
            return (startWeightProject, BONE - startWeightProject);
        }
        
        uint256 elapsed = block.timestamp - startTime;
        uint256 duration = endTime - startTime;
        
        uint256 weightChange;
        if (endWeightProject < startWeightProject) {
            weightChange = (startWeightProject - endWeightProject) * elapsed / duration;
            weightProject = startWeightProject - weightChange;
        } else {
            weightChange = (endWeightProject - startWeightProject) * elapsed / duration;
            weightProject = startWeightProject + weightChange;
        }
        
        weightCollateral = BONE - weightProject;
    }
    
    /// @notice Swap collateral for project tokens
    function swapExactIn(
        uint256 amountIn,
        uint256 minAmountOut
    ) external nonReentrant returns (uint256 amountOut) {
        require(isActive, "NOT_ACTIVE");
        require(block.timestamp <= endTime, "LBP_ENDED");
        
        (uint256 weightProject, uint256 weightCollateral) = getCurrentWeights();
        
        amountOut = LBPMath.calcOutGivenIn(
            collateralBalance,
            weightCollateral,
            projectTokenBalance,
            weightProject,
            amountIn,
            swapFee
        );
        
        require(amountOut >= minAmountOut, "SLIPPAGE");
        require(amountOut <= projectTokenBalance, "INSUFFICIENT_LIQUIDITY");
        
        collateralToken.safeTransferFrom(msg.sender, address(this), amountIn);
        projectToken.safeTransfer(msg.sender, amountOut);
        
        collateralBalance += amountIn;
        projectTokenBalance -= amountOut;
        
        emit Swap(msg.sender, address(collateralToken), address(projectToken), amountIn, amountOut);
    }
    
    /// @notice Get current spot price
    function getSpotPrice() external view returns (uint256) {
        (uint256 weightProject, uint256 weightCollateral) = getCurrentWeights();
        return LBPMath.calcSpotPrice(
            collateralBalance,
            weightCollateral,
            projectTokenBalance,
            weightProject,
            swapFee
        );
    }
    
    /// @notice Withdraw remaining tokens after LBP ends
    function withdraw() external onlyOwner {
        require(block.timestamp > endTime, "LBP_NOT_ENDED");
        
        uint256 projectBal = projectTokenBalance;
        uint256 collateralBal = collateralBalance;
        
        projectTokenBalance = 0;
        collateralBalance = 0;
        isActive = false;
        
        if (projectBal > 0) {
            projectToken.safeTransfer(owner(), projectBal);
        }
        if (collateralBal > 0) {
            collateralToken.safeTransfer(owner(), collateralBal);
        }
    }
}`}
            </pre>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-red-600" />
            <h2 className="text-xl font-bold text-gray-900">Security Considerations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-red-800 mb-3">Critical Vulnerabilities to Avoid</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Reentrancy:</strong> Always use ReentrancyGuard</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Overflow:</strong> Use Solidity 0.8+ or SafeMath</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Flash Loans:</strong> Consider TWAP oracles</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Precision Loss:</strong> Use high precision math</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Front-running:</strong> Implement deadlines and slippage</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-green-800 mb-3">Required Audits</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Shield className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  Professional smart contract audit
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Shield className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  Economic/tokenomics review
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Shield className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  Formal verification if possible
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Shield className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  Bug bounty program
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Shield className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  Testnet deployment and testing
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-900">Reference Implementations</h2>
          </div>

          <div className="space-y-4">
            <a
              href="https://github.com/balancer/balancer-v2-monorepo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
            >
              <div>
                <h3 className="font-medium text-gray-900">Balancer V2 Monorepo</h3>
                <p className="text-sm text-gray-600">Official Balancer implementation with LBP support</p>
              </div>
              <ExternalLink className="w-5 h-5 text-gray-400" />
            </a>

            <a
              href="https://docs.balancer.fi/concepts/pools/liquidity-bootstrapping.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
            >
              <div>
                <h3 className="font-medium text-gray-900">Balancer LBP Documentation</h3>
                <p className="text-sm text-gray-600">Official documentation on LBP mechanics</p>
              </div>
              <ExternalLink className="w-5 h-5 text-gray-400" />
            </a>

            <a
              href="https://github.com/balancer/balancer-v2-monorepo/blob/master/pkg/pool-weighted/contracts/smart/LiquidityBootstrappingPool.sol"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
            >
              <div>
                <h3 className="font-medium text-gray-900">LiquidityBootstrappingPool.sol</h3>
                <p className="text-sm text-gray-600">The actual Balancer LBP contract implementation</p>
              </div>
              <ExternalLink className="w-5 h-5 text-gray-400" />
            </a>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-xl p-6 text-white">
          <h2 className="text-xl font-bold mb-4">Recommendation</h2>
          <p className="mb-4">
            Unless you have specific custom requirements, we strongly recommend using existing battle-tested
            solutions like Balancer, Copper Launch, or Fjord Foundry. These platforms have:
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Millions of dollars in audits
            </li>
            <li className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Years of production usage
            </li>
            <li className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Active bug bounty programs
            </li>
            <li className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Large user bases and liquidity
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
